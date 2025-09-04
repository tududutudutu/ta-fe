import HtmlWebpackPlugin from "html-webpack-plugin";
import { dirname, resolve } from "path";
import { fileURLToPath } from 'url';

export default (_, { mode }) => {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const isProd = mode === "production";

  const config = {
    entry: "./index.js",
    output: {
      path: resolve(__dirname, "dist"),
      filename: "[name][contenthash].js",
      chunkFilename: "chunk[contenthash].js",
      clean: true,
    },
    resolve: {
      extensions: [".js"],
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          loader: "esbuild-loader",
          options: {
            target: "es2015",
          },
        },
        {
          test: /\.(png|jpe?g|gif|svg|webp)$/i,
          type: "asset/resource",
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "index.html",
      }),
    ],
    optimization: {
      moduleIds: "deterministic",
      removeAvailableModules: isProd,
      splitChunks: {
        chunks: isProd ? "all" : "async",
      },
    },
  };

  if (!isProd) {
    config.devServer = {
      static: {
        directory: resolve(__dirname, "public"),
      },
      compress: true,
      port: 3000,
      client: {
        overlay: {
          errors: true,
          warnings: false,
          runtimeErrors: true,
        },
      },
      allowedHosts: "localhost",
      open: true,
    };
  }

  return config;
}


