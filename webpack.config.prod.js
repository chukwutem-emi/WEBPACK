const path = require('path');

const HtmlWebpackPlugin = require("html-webpack-plugin")

module.exports = {
  mode: "production",
  entry: './src/app.ts',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  // This then tells Webpack that there will be generated source maps already, which it should extract and basically wire up correctly to the bundle it generates.
  devtool: false,
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/
      }
    ]
  },
  resolve: {
    // To tell Webpack which file extensions it adds to the imports it finds
    extensions: [".ts", ".js"]
  },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./index.html"
      })
    ],
};