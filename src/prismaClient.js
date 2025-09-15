// src/prismaClient.js
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

// single instance of PrismaClient
const prisma = new PrismaClient();

export default prisma;
