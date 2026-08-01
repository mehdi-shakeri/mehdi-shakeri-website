'use client'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {apiVersion,dataset,projectId} from './sanity/env'
import {schemaTypes} from './sanity/schemaTypes'
export default defineConfig({name:'default',title:'Mehdi Shakeri Website',projectId,dataset,basePath:'/studio',plugins:[structureTool(),visionTool({defaultApiVersion:apiVersion})],schema:{types:schemaTypes}})
