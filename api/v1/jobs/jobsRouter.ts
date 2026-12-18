import express from 'express'
import { createJobs } from './create'

const router = express.Router()

router.post('/create', createJobs)
