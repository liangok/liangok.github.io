import react from "@astrojs/react"
import {defineConfig} from 'astro/config'
import mdx from '@astrojs/mdx'
export default defineConfig({integrations:[mdx(),react()],build:{inlineStylesheets:'always'}})
