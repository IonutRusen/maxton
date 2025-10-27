// webpack.config.js
const Encore = require('@symfony/webpack-encore');
const RtlCssPlugin = require('rtlcss-webpack-plugin');

Encore
  .setOutputPath('public/assets/')
  .setPublicPath('/assets')
  .addEntry('blue-theme', './assets/sass/blue-theme.scss')
  .addEntry('main', './assets/sass/main.scss')
  .addEntry('bordered-theme', './assets/sass/bordered-theme.scss')
  .addEntry('dark-theme', './assets/sass/dark-theme.scss')
  .addEntry('responsive', './assets/sass/responsive.scss')
  .addEntry('semi-dark', './assets/sass/semi-dark.scss')
  // .addEntry('app', './assets/app.js')
  // .addEntry('calendar', './assets/plugins/fullcalendar/js/main.js')
  // .addEntry('bs-stepper', './assets/plugins/bs-stepper/js/main.js')
  .enableSingleRuntimeChunk()
  .enableSassLoader()
  .configureFilenames({
    css: 'sass/[name].min.css',
  })

  .copyFiles({
    from: './assets/fonts',
    to: 'fonts/[name].[ext]',
  })

  .copyFiles({
    from: './assets/css',
    to: 'css/[name].[ext]',
  })

  .copyFiles({
    from: './assets/images',
    to: 'images/[path][name].[ext]',
  })

  .copyFiles({
    from: './assets/js',
    to: 'js/[path][name].[ext]',
  })



  // .copyFiles({
  //   from: './assets/plugins/fullcalendar/js/main.js',
  //   to: 'json/plugins/[name].[ext]', // Ensure unique path or filename
  // })

  .copyFiles({
    from: './assets/plugins',
    to: 'plugins/[path][name].[ext]',
  })

  .copyFiles({
    from: './assets/styles',
    to: 'styles/[name].[ext]',
  })

  //   .copyFiles({
  //     from: './assets/libs',
  //     to: 'libs/[path][name].[ext]',
  //   })

  /*
   * RTL CSS GENERATION
   */
  // .addLoader({
  //   test: /\.scss$/,
  //   use: [
  //     'css-loader',
  //     'sass-loader',
  //     {
  //       loader: 'sass-loader',
  //       options: {
  //         // rtlcss options, if needed
  //       },
  //     },
  //   ],
  // })

  // .webpackConfig({
  //   plugins: [
  //       new RtlCssPlugin()
  //   ],
  //   stats: {
  //       children: true,
  //   },
  // })

  //   .addPlugin(new RtlCssPlugin({
  //     filename: 'css/[name]-rtl.min.css',
  //   }))

  /*
   * FEATURE CONFIG
   */
  .cleanupOutputBeforeBuild()
  .enableBuildNotifications();

module.exports = Encore.getWebpackConfig();
