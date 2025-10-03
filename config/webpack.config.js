const path = require("path")
const Dotenv = require("dotenv-webpack")
const dotenv = require("dotenv").config({
    path: path.join(__dirname, "../.env"),
}).parsed
const NodePolyfillPlugin = require("node-polyfill-webpack-plugin")
const webpack = require("webpack")
const HtmlWebpackPlugin = require("html-webpack-plugin")
const CircularDependencyPlugin = require("circular-dependency-plugin")

const domainApp = dotenv.REACT_APP_BASE_URL || "http://localhost:9000/"

const { resolve } = path

const currentDate = new Date()
const year = currentDate.getFullYear()
const month = String(currentDate.getMonth() + 1).padStart(2, "0")
const day = String(currentDate.getDate()).padStart(2, "0")
const hours = String(currentDate.getHours() + 7).padStart(2, "0")
const minutes = String(currentDate.getMinutes()).padStart(2, "0")

const formattedDate = `${year}${month}${day}${hours}${minutes}`

module.exports = {
    mode: "development",
    entry: resolve(__dirname, "../src/index.js"),
    output: {
        filename: `cst_[name].js?v=${formattedDate}`,
        path: path.resolve(__dirname, "./../build"),
        publicPath: domainApp,
    },
    devServer: {
        port: 9000,
        historyApiFallback: {
            disableDotRule: true,
        },
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods":
                "GET, POST, PUT, DELETE, PATCH, OPTIONS",
            "Access-Control-Allow-Headers":
                "X-Requested-With, content-type, Authorization",
        },
    },
    resolve: {
        extensions: [".js", ".jsx", ".ts", ".tsx"],
        alias: {
            assets: resolve(__dirname, "../src/assets/"),
            pages: resolve(__dirname, "../src/pages/"),
            component: resolve(__dirname, "../src/component/"),
            context: resolve(__dirname, "../src/context/"),
            styled: resolve(__dirname, "../src/styled/"),
            helper: resolve(__dirname, "../src/helper/"),
            hook: resolve(__dirname, "../src/hook/"),
            lib: resolve(__dirname, "../src/lib/"),
        },
        fallback: {
            fs: false,
        },
    },
    module: {
        rules: [
            {
                test: /\.m?js$/,
                resolve: {
                    fullySpecified: false,
                },
            },
            {
                test: /\.(js|jsx|ts|tsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: [
                            "@babel/preset-react",
                            "@babel/preset-env",
                            [
                                "@babel/preset-typescript",
                                {
                                    isTSX: true,
                                    allExtensions: true,
                                },
                            ],
                        ],
                        plugins: ["@babel/plugin-transform-runtime"],
                    },
                },
            },
            {
                test: /\.(png|jpg|jpeg|gif|webp|ttf|eot|woff(2)?)(\?[a-z0-9=&.]+)?$/,
                loader: "file-loader",
            },
            {
                test: /\.svg(\?v=\d+\.\d+\.\d+)?$/,
                issuer: /\.[jt]sx?$/,
                use: [
                    {
                        loader: "babel-loader",
                    },
                    {
                        loader: "@svgr/webpack",
                        options: {
                            babel: false,
                            icon: true,
                        },
                    },
                    {
                        loader: "url-loader",
                    },
                ],
            },
            {
                test: /\.s[ac]ss$/i,
                use: [
                    // Creates `style` nodes from JS strings
                    "style-loader",
                    // Translates CSS into CommonJS
                    "css-loader",
                    // Compiles Sass to CSS
                    "sass-loader",
                ],
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.less$/,
                use: [
                    { loader: "style-loader" },
                    { loader: "css-loader" },
                    {
                        loader: "less-loader",
                        options: {
                            lessOptions: {
                                javascriptEnabled: true,
                            },
                        },
                    },
                ],
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),
        new webpack.ProvidePlugin({ React: "react" }),
        new Dotenv({
            // ignoreStub: true,
            path: "./.env",
        }),
        new NodePolyfillPlugin(),
        // new CircularDependencyPlugin({
        //     // exclude detection of files based on a RegExp
        //     exclude: /a\.js|node_modules/,
        //     // add errors to webpack instead of warnings
        //     failOnError: true,
        //     // allow import cycles that include an asyncronous import,
        //     // e.g. via import(/* webpackMode: "weak" */ './file.js')
        //     allowAsyncCycles: false,
        //     // set the current working directory for displaying module paths
        //     cwd: process.cwd(),
        // }),
    ],
}
