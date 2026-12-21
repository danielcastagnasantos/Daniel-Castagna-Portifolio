import { Config } from "@remotion/cli/config";

// Renderização vertical 1080x1920 @ 60 fps, H.264 de alta qualidade.
Config.setVideoImageFormat("png");
Config.setColorSpace("bt709");
Config.setCodec("h264");
Config.setCrf(16);
Config.setPixelFormat("yuv420p");
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer("angle");
