package com.spark3d.launcher;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.util.Base64;
import java.io.File;
import java.io.FileOutputStream;

public final class SparkThemeStore {
    private static final String PREFS = "spark3d_native_theme_prefs";
    private static final String FILE_WALLPAPER = "spark3d_active_wallpaper.png";
    private static final String FILE_CHARACTER = "spark3d_active_character.png";

    private SparkThemeStore() {}

    public static class ThemeParams {
        public long version;
        public int accentColor;
        public float scale;
        public float offsetX;
        public float offsetY;
        public float depth;
        public float overlayOpacity;
        public String particleEffect;
        public boolean includeCharacterInWallpaper;
    }

    public static boolean saveThemeAssets(
            Context ctx,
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
        try {
            if (wallpaperDataUrl != null && !wallpaperDataUrl.isEmpty()) {
                writeDataUrlToFile(ctx, wallpaperDataUrl, FILE_WALLPAPER);
            }
            if (characterDataUrl != null && !characterDataUrl.isEmpty()) {
                writeDataUrlToFile(ctx, characterDataUrl, FILE_CHARACTER);
            }

            int parsedColor = Color.parseColor("#EF4444");
            try {
                if (accentHex != null && !accentHex.isEmpty()) {
                    parsedColor = Color.parseColor(accentHex);
                }
            } catch (Exception ignored) {
            }

            SharedPreferences prefs = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            prefs.edit()
                    .putLong("version", System.currentTimeMillis())
                    .putInt("accentColor", parsedColor)
                    .putFloat("scale", scale)
                    .putFloat("offsetX", offsetX)
                    .putFloat("offsetY", offsetY)
                    .putFloat("depth", depth)
                    .putFloat("overlayOpacity", overlayOpacity)
                    .putString("particleEffect", particleEffect != null ? particleEffect : "websilk")
                    .putBoolean("includeCharacterInWallpaper", includeCharacterInWallpaper)
                    .apply();
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public static ThemeParams loadParams(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        ThemeParams p = new ThemeParams();
        p.version = prefs.getLong("version", 0L);
        p.accentColor = prefs.getInt("accentColor", Color.parseColor("#EF4444"));
        p.scale = prefs.getFloat("scale", 1.05f);
        p.offsetX = prefs.getFloat("offsetX", 0f);
        p.offsetY = prefs.getFloat("offsetY", 10f);
        p.depth = prefs.getFloat("depth", 88f);
        p.overlayOpacity = prefs.getFloat("overlayOpacity", 0.92f);
        p.particleEffect = prefs.getString("particleEffect", "websilk");
        p.includeCharacterInWallpaper = prefs.getBoolean("includeCharacterInWallpaper", true);
        return p;
    }

    public static Bitmap loadWallpaperBitmap(Context ctx) {
        File file = new File(ctx.getFilesDir(), FILE_WALLPAPER);
        if (!file.exists()) return null;
        return BitmapFactory.decodeFile(file.getAbsolutePath());
    }

    public static Bitmap loadCharacterBitmap(Context ctx) {
        File file = new File(ctx.getFilesDir(), FILE_CHARACTER);
        if (!file.exists()) return null;
        return BitmapFactory.decodeFile(file.getAbsolutePath());
    }

    private static void writeDataUrlToFile(Context ctx, String dataUrl, String fileName) throws Exception {
        String base64 = dataUrl.contains(",") ? dataUrl.split(",")[1] : dataUrl;
        byte[] bytes = Base64.decode(base64, Base64.DEFAULT);
        Bitmap bmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
        if (bmp == null) return;
        File outFile = new File(ctx.getFilesDir(), fileName);
        FileOutputStream fos = new FileOutputStream(outFile);
        try {
            bmp.compress(Bitmap.CompressFormat.PNG, 95, fos);
            fos.flush();
        } finally {
            fos.close();
        }
    }
}
