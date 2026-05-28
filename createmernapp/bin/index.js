#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { generateProject } from '../lib/generator.js';

program
  .version('1.0.0')
  .description('Scaffold a complete production-ready MERN stack application')
  .argument('[project-name]', 'Name of the project directory')
  .action(async (projectName) => {
    let finalProjectName = projectName;

    if (!finalProjectName) {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'projectName',
          message: 'What is your project name?',
          default: 'my-mern-app',
          validate: (input) => input.trim() !== '' ? true : 'Project name cannot be empty!'
        }
      ]);
      finalProjectName = answers.projectName;
    }

    console.log(chalk.cyan(`\nStarting project generation for: ${chalk.bold(finalProjectName)}\n`));
    
    await generateProject(finalProjectName);
  });

program.parse(process.argv);
