import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron'
import renderer from 'vite-plugin-electron-renderer'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const enableElectron = env.VITE_ENABLE_ELECTRON !== 'false'

  const plugins: any[] = [react()]

  if (enableElectron) {
    plugins.push(
      electron([
        {
          entry: 'electron/main.ts',
          vite: {
            build: {
              outDir: 'dist-electron'
            }
          },
          onstart(options) {
            try {
              options.startup()
            } catch (e) {
              console.log('Electron 启动失败，可在浏览器中预览:', 'http://localhost:5173')
            }
          }
        }
      ])
    )
    plugins.push(renderer())
  }

  return {
    plugins,
    server: {
      port: 5173
    }
  }
})
