package com.spark3d.launcher;

import android.app.WallpaperManager;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.drawable.BitmapDrawable;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import java.io.ByteArrayOutputStream;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            webView.setBackgroundColor(Color.parseColor("#090B0E"));
            webView.addJavascriptInterface(new SparkNativeBridge(), "SparkNative");
        }
    }

    public class SparkNativeBridge {

        @JavascriptInterface
        public boolean isNativeAndroid() {
            return true;
        }

        @JavascriptInterface
        public boolean saveThemeAssets(
                String wallpaperDataUrl,
                String characterDataUrl,
                String accentHex,
                float scale,
                float offsetX,
                float offsetY,
                float depth,
                float overlayOpacity,
                String particleEffect,
                boolean includeCharacterInWallpaper
        ) {
            boolean saved = SparkThemeStore.saveThemeAssets(
                    getApplicationContext(),
                    wallpaperDataUrl,
                    characterDataUrl,
                    accentHex,
                    scale,
                    offsetX,
                    offsetY,
                    depth,
                    overlayOpacity,
                    particleEffect,
                    includeCharacterInWallpaper
            );
            if (saved && SparkOverlayService.isRunning) {
                Intent refreshIntent = new Intent(MainActivity.this, SparkOverlayService.class);
                refreshIntent.setAction(SparkOverlayService.ACTION_REFRESH);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    startForegroundService(refreshIntent);
                } else {
                    startService(refreshIntent);
                }
            }
            return saved;
        }

        @JavascriptInterface
        public boolean applyLiveWallpaper() {
            try {
                Intent intent = new Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER);
                intent.putExtra(
                        WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                        new ComponentName(MainActivity.this, SparkLiveWallpaperService.class)
                );
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
                return true;
            } catch (Exception e) {
                try {
                    Intent chooser = new Intent(WallpaperManager.ACTION_LIVE_WALLPAPER_CHOOSER);
                    chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(chooser);
                    return true;
                } catch (Exception ignored) {
                    return false;
                }
            }
        }

        @JavascriptInterface
        public boolean hasOverlayPermission() {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
            return Settings.canDrawOverlays(MainActivity.this);
        }

        @JavascriptInterface
        public boolean requestOverlayPermission() {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    Intent intent = new Intent(
                            Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                            Uri.parse("package:" + getPackageName())
                    );
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                    return true;
                }
                return true;
            } catch (Exception e) {
                return openSystemSettings();
            }
        }

        @JavascriptInterface
        public boolean startOverAppsOverlay() {
            if (!hasOverlayPermission()) {
                return false;
            }
            try {
                Intent intent = new Intent(MainActivity.this, SparkOverlayService.class);
                intent.setAction(SparkOverlayService.ACTION_START);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    startForegroundService(intent);
                } else {
                    startService(intent);
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean stopOverAppsOverlay() {
            try {
                Intent intent = new Intent(MainActivity.this, SparkOverlayService.class);
                stopService(intent);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean isOverAppsOverlayRunning() {
            return SparkOverlayService.isRunning;
        }

        @JavascriptInterface
        public boolean setWallpaperBase64(final String dataUrl, final String target) {
            try {
                if (dataUrl == null || dataUrl.isEmpty()) return false;
                String base64 = dataUrl.contains(",") ? dataUrl.split(",")[1] : dataUrl;
                byte[] bytes = Base64.decode(base64, Base64.DEFAULT);
                final Bitmap bitmap = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                if (bitmap == null) return false;

                new Thread(new Runnable() {
                    @Override
                    public void run() {
                        try {
                            WallpaperManager wm = WallpaperManager.getInstance(getApplicationContext());
                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                                int flags = WallpaperManager.FLAG_SYSTEM | WallpaperManager.FLAG_LOCK;
                                if ("home".equals(target)) {
                                    flags = WallpaperManager.FLAG_SYSTEM;
                                } else if ("lock".equals(target)) {
                                    flags = WallpaperManager.FLAG_LOCK;
                                }
                                wm.setBitmap(bitmap, null, true, flags);
                            } else {
                                wm.setBitmap(bitmap);
                            }
                        } catch (Exception ignored) {
                        }
                    }
                }).start();
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String getInstalledAppsJson() {
            JSONArray array = new JSONArray();
            try {
                PackageManager pm = getPackageManager();
                Intent mainIntent = new Intent(Intent.ACTION_MAIN, null);
                mainIntent.addCategory(Intent.CATEGORY_LAUNCHER);
                List<ResolveInfo> apps = pm.queryIntentActivities(mainIntent, 0);
                Collections.sort(apps, new Comparator<ResolveInfo>() {
                    @Override
                    public int compare(ResolveInfo a, ResolveInfo b) {
                        CharSequence la = a.loadLabel(pm);
                        CharSequence lb = b.loadLabel(pm);
                        return la.toString().compareToIgnoreCase(lb.toString());
                    }
                });

                String selfPkg = getPackageName();
                for (ResolveInfo info : apps) {
                    String pkg = info.activityInfo.packageName;
                    if (pkg.equals(selfPkg)) continue;

                    JSONObject obj = new JSONObject();
                    obj.put("label", info.loadLabel(pm).toString());
                    obj.put("packageName", pkg);

                    try {
                        Drawable icon = info.loadIcon(pm);
                        Bitmap bmp = drawableToScaledBitmap(icon, 84);
                        ByteArrayOutputStream out = new ByteArrayOutputStream();
                        bmp.compress(Bitmap.CompressFormat.PNG, 85, out);
                        String b64 = Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
                        obj.put("iconDataUrl", "data:image/png;base64," + b64);
                    } catch (Exception ignored) {
                    }

                    array.put(obj);
                }
            } catch (Exception ignored) {
            }
            return array.toString();
        }

        @JavascriptInterface
        public boolean launchApp(String packageName) {
            try {
                if (packageName == null || packageName.isEmpty()) return false;
                Intent launch = getPackageManager().getLaunchIntentForPackage(packageName);
                if (launch == null) return false;
                launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(launch);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean openDefaultHomeSettings() {
            try {
                Intent intent = new Intent(Settings.ACTION_HOME_SETTINGS);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
                return true;
            } catch (Exception e) {
                return openSystemSettings();
            }
        }

        @JavascriptInterface
        public boolean openSystemSettings() {
            try {
                Intent intent = new Intent(Settings.ACTION_SETTINGS);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        private Bitmap drawableToScaledBitmap(Drawable drawable, int size) {
            if (drawable instanceof BitmapDrawable && ((BitmapDrawable) drawable).getBitmap() != null) {
                return Bitmap.createScaledBitmap(((BitmapDrawable) drawable).getBitmap(), size, size, true);
            }
            Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
            Canvas canvas = new Canvas(bitmap);
            drawable.setBounds(0, 0, canvas.getWidth(), canvas.getHeight());
            drawable.draw(canvas);
            return bitmap;
        }
    }
}
