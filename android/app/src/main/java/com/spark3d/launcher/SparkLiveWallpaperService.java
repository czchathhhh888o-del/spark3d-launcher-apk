package com.spark3d.launcher;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.RadialGradient;
import android.graphics.Shader;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Handler;
import android.os.Looper;
import android.service.wallpaper.WallpaperService;
import android.view.SurfaceHolder;
import java.util.Random;

public class SparkLiveWallpaperService extends WallpaperService {

    @Override
    public Engine onCreateEngine() {
        return new SparkEngine();
    }

    private class SparkEngine extends Engine implements SensorEventListener {
        private final Handler handler = new Handler(Looper.getMainLooper());
        private final Paint bitmapPaint = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        private final Paint glowPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint particlePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Matrix drawMatrix = new Matrix();

        private SensorManager sensorManager;
        private Sensor accelerometer;

        private boolean visible = false;
        private int surfaceWidth = 1080;
        private int surfaceHeight = 2436;

        private float tiltX = 0f;
        private float tiltY = 0f;
        private float smoothTiltX = 0f;
        private float smoothTiltY = 0f;
        private float homeOffsetRatio = 0.5f;
        private long startTimeMs = System.currentTimeMillis();

        private SparkThemeStore.ThemeParams params;
        private long loadedVersion = -1L;
        private Bitmap wallpaperBitmap;
        private Bitmap characterBitmap;

        private static final int PARTICLE_COUNT = 38;
        private final float[] px = new float[PARTICLE_COUNT];
        private final float[] py = new float[PARTICLE_COUNT];
        private final float[] pSpeed = new float[PARTICLE_COUNT];
        private final float[] pSize = new float[PARTICLE_COUNT];
        private final Random random = new Random();

        private final Runnable drawRunner = new Runnable() {
            @Override
            public void run() {
                drawFrame();
                if (visible) {
                    handler.postDelayed(this, 24);
                }
            }
        };

        @Override
        public void onCreate(SurfaceHolder surfaceHolder) {
            super.onCreate(surfaceHolder);
            sensorManager = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
            if (sensorManager != null) {
                accelerometer = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
            }
            for (int i = 0; i < PARTICLE_COUNT; i++) {
                px[i] = random.nextFloat();
                py[i] = random.nextFloat();
                pSpeed[i] = 0.0018f + random.nextFloat() * 0.0045f;
                pSize[i] = 2.2f + random.nextFloat() * 4.5f;
            }
            reloadThemeIfNeeded(true);
        }

        @Override
        public void onVisibilityChanged(boolean visible) {
            this.visible = visible;
            if (visible) {
                reloadThemeIfNeeded(false);
                if (sensorManager != null && accelerometer != null) {
                    sensorManager.registerListener(this, accelerometer, SensorManager.SENSOR_DELAY_GAME);
                }
                handler.removeCallbacks(drawRunner);
                handler.post(drawRunner);
            } else {
                handler.removeCallbacks(drawRunner);
                if (sensorManager != null) {
                    sensorManager.unregisterListener(this);
                }
            }
        }

        @Override
        public void onSurfaceChanged(SurfaceHolder holder, int format, int width, int height) {
            super.onSurfaceChanged(holder, format, width, height);
            surfaceWidth = Math.max(width, 1);
            surfaceHeight = Math.max(height, 1);
            drawFrame();
        }

        @Override
        public void onOffsetsChanged(
                float xOffset,
                float yOffset,
                float xOffsetStep,
                float yOffsetStep,
                int xPixelOffset,
                int yPixelOffset
        ) {
            homeOffsetRatio = xOffset;
        }

        @Override
        public void onSurfaceDestroyed(SurfaceHolder holder) {
            super.onSurfaceDestroyed(holder);
            visible = false;
            handler.removeCallbacks(drawRunner);
            if (sensorManager != null) {
                sensorManager.unregisterListener(this);
            }
        }

        @Override
        public void onDestroy() {
            super.onDestroy();
            handler.removeCallbacks(drawRunner);
            if (sensorManager != null) {
                sensorManager.unregisterListener(this);
            }
            recycleBitmaps();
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

        private void reloadThemeIfNeeded(boolean force) {
            SparkThemeStore.ThemeParams latest = SparkThemeStore.loadParams(SparkLiveWallpaperService.this);
            if (!force && params != null && latest.version == loadedVersion) {
                return;
            }
            params = latest;
            loadedVersion = latest.version;
            recycleBitmaps();
            wallpaperBitmap = SparkThemeStore.loadWallpaperBitmap(SparkLiveWallpaperService.this);
            characterBitmap = SparkThemeStore.loadCharacterBitmap(SparkLiveWallpaperService.this);
        }

        private void recycleBitmaps() {
            if (wallpaperBitmap != null && !wallpaperBitmap.isRecycled()) {
                wallpaperBitmap.recycle();
                wallpaperBitmap = null;
            }
            if (characterBitmap != null && !characterBitmap.isRecycled()) {
                characterBitmap.recycle();
                characterBitmap = null;
            }
        }

        private void drawFrame() {
            SurfaceHolder holder = getSurfaceHolder();
            if (holder == null) return;

            Canvas canvas = null;
            try {
                canvas = holder.lockCanvas();
                if (canvas == null) return;

                reloadThemeIfNeeded(false);

                smoothTiltX += (tiltX - smoothTiltX) * 0.14f;
                smoothTiltY += (tiltY - smoothTiltY) * 0.14f;

                float depthRatio = params != null ? Math.max(0.25f, params.depth / 100f) : 0.85f;
                int accent = params != null ? params.accentColor : Color.parseColor("#EF4444");
                float elapsedSec = (System.currentTimeMillis() - startTimeMs) / 1000f;

                canvas.drawColor(Color.BLACK);

                float bgShiftX = (-smoothTiltX * 32f * depthRatio) + ((0.5f - homeOffsetRatio) * 36f);
                float bgShiftY = -smoothTiltY * 26f * depthRatio;
                if (wallpaperBitmap != null && !wallpaperBitmap.isRecycled()) {
                    float scale = Math.max(
                            (float) surfaceWidth / wallpaperBitmap.getWidth(),
                            (float) surfaceHeight / wallpaperBitmap.getHeight()
                    ) * 1.10f;
                    float drawW = wallpaperBitmap.getWidth() * scale;
                    float drawH = wallpaperBitmap.getHeight() * scale;
                    float left = (surfaceWidth - drawW) * 0.5f + bgShiftX;
                    float top = (surfaceHeight - drawH) * 0.5f + bgShiftY;

                    drawMatrix.reset();
                    drawMatrix.postScale(scale, scale);
                    drawMatrix.postTranslate(left, top);
                    bitmapPaint.setAlpha(255);
                    canvas.drawBitmap(wallpaperBitmap, drawMatrix, bitmapPaint);
                }

                float auraRadius = Math.max(surfaceWidth, surfaceHeight) * 0.48f;
                Shader shader = new RadialGradient(
                        surfaceWidth * 0.5f + smoothTiltX * 28f,
                        surfaceHeight * 0.46f + smoothTiltY * 24f,
                        auraRadius,
                        new int[] { Color.argb(64, Color.red(accent), Color.green(accent), Color.blue(accent)), Color.TRANSPARENT },
                        null,
                        Shader.TileMode.CLAMP
                );
                glowPaint.setShader(shader);
                canvas.drawRect(0, 0, surfaceWidth, surfaceHeight, glowPaint);

                String effect = params != null ? params.particleEffect : "websilk";
                boolean falling = "websilk".equals(effect);
                int pColor = falling ? Color.argb(175, 244, 248, 255) : Color.argb(190, Color.red(accent), Color.green(accent), Color.blue(accent));
                particlePaint.setColor(pColor);
                for (int i = 0; i < PARTICLE_COUNT; i++) {
                    py[i] += falling ? pSpeed[i] : -pSpeed[i];
                    if (py[i] > 1.05f) py[i] = -0.05f;
                    if (py[i] < -0.05f) py[i] = 1.05f;
                    float cx = px[i] * surfaceWidth + smoothTiltX * (18f + (i % 4) * 8f);
                    float cy = py[i] * surfaceHeight + smoothTiltY * (14f + (i % 4) * 6f);
                    canvas.drawCircle(cx, cy, pSize[i], particlePaint);
                }

                if (params != null && params.includeCharacterInWallpaper && characterBitmap != null && !characterBitmap.isRecycled()) {
                    float baseScale = Math.min(
                            (surfaceWidth * 0.92f) / characterBitmap.getWidth(),
                            (surfaceHeight * 0.72f) / characterBitmap.getHeight()
                    ) * Math.max(0.65f, Math.min(1.5f, params.scale));

                    float bobY = (float) Math.sin(elapsedSec * 1.35f) * 14f;
                    float charShiftX = (smoothTiltX * 48f * depthRatio) + (params.offsetX * (surfaceWidth / 360f));
                    float charShiftY = (smoothTiltY * 38f * depthRatio) + (params.offsetY * (surfaceHeight / 780f)) + bobY;

                    float drawW = characterBitmap.getWidth() * baseScale;
                    float drawH = characterBitmap.getHeight() * baseScale;
                    float left = (surfaceWidth - drawW) * 0.5f + charShiftX;
                    float top = (surfaceHeight - drawH) * 0.52f + charShiftY;

                    drawMatrix.reset();
                    drawMatrix.postScale(baseScale, baseScale);
                    drawMatrix.postTranslate(left, top);
                    bitmapPaint.setAlpha(255);
                    canvas.drawBitmap(characterBitmap, drawMatrix, bitmapPaint);
                }
            } catch (Exception ignored) {
            } finally {
                if (canvas != null) {
                    try {
                        holder.unlockCanvasAndPost(canvas);
                    } catch (Exception ignored) {
                    }
                }
            }
        }
    }
}
