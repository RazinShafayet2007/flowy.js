import esbuild from 'esbuild';

esbuild.build({
  entryPoints: ['src/index.js'], // your main entry
  bundle: true,
  minify: true,
  outfile: 'dist/flowvibe.min.js',
  format: 'iife', // works in browsers
  globalName: 'FlowVibe', // accessible in <script>
}).catch(() => process.exit(1));
