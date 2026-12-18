package com.spark3d.launcher;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Build;
import android.os.IBinder;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import java.util.Random;

public class SparkOverlayService extends Service {
    public static final String ACTION_START = "com.spark3d.launcher.ACTION_START_OVERLAY";
    public static final String ACTION_STOP = "com.spark3d.launcher.ACTION_STOP_OVERLAY";
    public static final String ACTION_REFRESH = "com.spark3d.launcher.ACTION_REFRESH_OVERLAY";

    public static volatile boolean isRunning = false;

    private static final String CHANNEL_ID = "spark3d_overlay_channel";
    private static final int NOTIFICATION_ID = 3030;

    private WindowManager windowManager;
    private OverlayCanvasView overlayView;

    @Override
    public void onCreate() {
        super.onCreate();
        startAsForeground();
        windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
        attachOverlayIfPermitted();
        isRunning = true;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            stopSelf();
            return START_NOT_STICKY;
        }
        if (overlayView != null) {
            overlayView.reloadTheme();
        } else {
            attachOverlayIfPermitted();
        }
        isRunning = true;
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        isRunning = false;
        detachOverlay();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void startAsForeground() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID,
                    "Spark3D Over-Apps 3D Layer",
                    NotificationManager.IMPORTANCE_LOW
            );
            channel.setDescription("Keeps your floating 3D character active over your home screen and apps.");
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) {
                nm.createNotificationChannel(channel);
            }
        }

        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent openPending = PendingIntent.getActivity(this, 1, openIntent, piFlags);

        Intent stopIntent = new Intent(this, SparkOverlayService.class);
        stopIntent.setAction(ACTION_STOP);
        PendingIntent stopPending = PendingIntent.getService(this, 2, stopIntent, piFlags);

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);

        builder.setContentTitle("Spark3D Floating Character Active")
                .setContentText("Taps pass straight through to your real apps. Tap Turn Off to hide.")
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentIntent(openPending)
                .setOngoing(true)
                .addAction(0, "Turn Off", stopPending);

        Notification notification = builder.build();
        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(NOTIFICATION_ID, notification);
        }
    }

    private void attachOverlayIfPermitted() {
        if (overlayView != null || windowManager == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !Settings.canDrawOverlays(this)) {
            stopSelf();
            return;
        }

        int layoutType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
                : WindowManager.LayoutParams.TYPE_PHONE;

        int flags = WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS;

        WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT,
                WindowManager.LayoutParams.MATCH_PARENT,
                layoutType,
                flags,
                PixelFormat.TRANSLUCENT
        );
        params.gravity = Gravity.TOP | Gravity.START;

        overlayView = new OverlayCanvasView(this);
        try {
            windowManager.addView(overlayView, params);
        } catch (Exception e) {
            overlayView = null;
            stopSelf();
        }
    }

    private void detachOverlay() {
        if (overlayView != null && windowManager != null) {
            overlayView.cleanup();
            try {
                windowManager.removeView(overlayView);
            } catch (Exception ignored) {
            }
            overlayView = null;
        }
    }

    private static class OverlayCanvasView extends View implements SensorEventListener {
        private final Paint bitmapPaint = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        private final Paint particlePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Matrix matrix = new Matrix();

        private SensorManager sensorManager;
        private Sensor accelerometer;
        private SparkThemeStore.ThemeParams params;
        private Bitmap characterBitmap;

        private float tiltX = 0f;
        private float tiltY = 0f;
        private float smoothTiltX = 0f;
        private float smoothTiltY = 0f;
        private final long startMs = System.currentTimeMillis();

        private static final int PARTICLE_COUNT = 22;
        private final float[] px = new float[PARTICLE_COUNT];
        private final float[] py = new float[PARTICLE_COUNT];
        private final float[] pSpeed = new float[PARTICLE_COUNT];
        private final float[] pSize = new float[PARTICLE_COUNT];
        private final Random random = new Random();

        public OverlayCanvasView(Context context) {
            super(context);
            sensorManager = (SensorManager) context.getSystemService(Context.SENSOR_SERVICE);
            if (sensorManager != null) {
                accelerometer = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
                if (accelerometer != null) {
                    sensorManager.registerListener(this, accelerometer, SensorManager.SENSOR_DELAY_GAME);
                }
            }
            for (int i = 0; i < PARTICLE_COUNT; i++) {
                px[i] = random.nextFloat();
                py[i] = random.nextFloat();
                pSpeed[i] = 0.002f + random.nextFloat() * 0.004f;
                pSize[i] = 2f + random.nextFloat() * 3.8f;
            }
            reloadTheme();
        }

        public void reloadTheme() {
            params = SparkThemeStore.loadParams(getContext());
            if (characterBitmap != null && !characterBitmap.isRecycled()) {
                characterBitmap.recycle();
                characterBitmap = null;
            }
            characterBitmap = SparkThemeStore.loadCharacterBitmap(getContext());
            invalidate();
        }

        public void cleanup() {
            if (sensorManager != null) {
                sensorManager.unregisterListener(this);
            }
            if (characterBitmap != null && !characterBitmap.isRecycled()) {
                characterBitmap.recycle();
                characterBitmap = null;
            }
        }

        @Override
        public void onSensorChanged(SensorEvent event) {
            if (event.sensor.getType() != Sensor.TYPE_ACCELEROMETER) return;
            float ax = event.values[0];
            float ay = event.values[1];
            tiltX = Math.max(-1f, Math.min(1f, -ax / 5.5f));
            tiltY = Math.max(-1f, Math.min(1f, (ay - 5.0f) / 5.5f));
        }

        @Override
        public void onAccuracyChanged(Sensor sensor, int accuracy) {}

        @Override
        protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            int w = getWidth();
            int h = getHeight();
            if (w <= 0 || h <= 0 || params == null) return;

            smoothTiltX += (tiltX - smoothTiltX) * 0.14f;
            smoothTiltY += (tiltY - smoothTiltY) * 0.14f;

            float elapsedSec = (System.currentTimeMillis() - startMs) / 1000f;
            float depthRatio = Math.max(0.25f, params.depth / 100f);
            int alpha = Math.max(60, Math.min(255, Math.round(params.overlayOpacity * 255f)));

            if (characterBitmap != null && !characterBitmap.isRecycled()) {
                float baseScale = Math.min(
                        (w * 0.88f) / characterBitmap.getWidth(),
                        (h * 0.68f) / characterBitmap.getHeight()
                ) * Math.max(0.65f, Math.min(1.5f, params.scale));

                float bobY = (float) Math.sin(elapsedSec * 1.4f) * 14f;
                float shiftX = (smoothTiltX * 42f * depthRatio) + (params.offsetX * (w / 360f));
                float shiftY = (smoothTiltY * 32f * depthRatio) + (params.offsetY * (h / 780f)) + bobY;

                float drawW = characterBitmap.getWidth() * baseScale;
                float drawH = characterBitmap.getHeight() * baseScale;
                float left = (w - drawW) * 0.5f + shiftX;
                float top = (h - drawH) * 0.50f + shiftY;

                matrix.reset();
                matrix.postScale(baseScale, baseScale);
                matrix.postTranslate(left, top);
                bitmapPaint.setAlpha(alpha);
                canvas.drawBitmap(characterBitmap, matrix, bitmapPaint);
            }

            boolean falling = "websilk".equals(params.particleEffect);
            int accent = params.accentColor;
            int pColor = falling
                    ? Color.argb(Math.round(alpha * 0.55f), 244, 248, 255)
                    : Color.argb(Math.round(alpha * 0.65f), Color.red(accent), Color.green(accent), Color.blue(accent));
            particlePaint.setColor(pColor);
            for (int i = 0; i < PARTICLE_COUNT; i++) {
                py[i] += falling ? pSpeed[i] : -pSpeed[i];
                if (py[i] > 1.05f) py[i] = -0.05f;
                if (py[i] < -0.05f) py[i] = 1.05f;
                float cx = px[i] * w + smoothTiltX * (20f + (i % 3) * 8f);
                float cy = py[i] * h + smoothTiltY * (14f + (i % 3) * 6f);
                canvas.drawCircle(cx, cy, pSize[i], particlePaint);
            }

            postInvalidateDelayed(28);
        }
    }
}
