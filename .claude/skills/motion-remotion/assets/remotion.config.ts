// Cấu hình CLI. Lưu ý: khung chỉ là kỹ thuật (hợp đồng render), không phải mẫu thiết kế.
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
