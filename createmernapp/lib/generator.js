import fs from 'fs-extra';
import path from 'path';
import ora from 'ora';
import chalk from 'chalk';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generateProject = async (projectName) => {
  const targetDir = path.join(process.cwd(), projectName);
  const templateDir = path.join(__dirname, '..', 'templates', 'base');

  if (fs.existsSync(targetDir)) {
    console.error(chalk.red(`\nError: Directory "${projectName}" already exists.\n`));
    process.exit(1);
  }

  const spinner = ora('Creating project directories and copying templates...').start();

  try {
    // 1. Copy Templates
    await fs.copy(templateDir, targetDir);
    
    // 2. Rename .env.example files to .env
    const clientEnv = path.join(targetDir, 'client', '.env.example');
    const serverEnv = path.join(targetDir, 'server', '.env.example');
    if (fs.existsSync(clientEnv)) fs.renameSync(clientEnv, path.join(targetDir, 'client', '.env'));
    if (fs.existsSync(serverEnv)) fs.renameSync(serverEnv, path.join(targetDir, 'server', '.env'));

    spinner.succeed('Project created successfully.');

    // 2. Adjust package.json name (optional, but good practice)
    // We skip deep JSON modifications to keep it simple for the base template.

    // 3. Initialize Git
    spinner.start('Initializing Git repository...');
    try {
      execSync('git init', { cwd: targetDir, stdio: 'ignore' });
      spinner.succeed('Git initialized.');
    } catch (e) {
      spinner.fail('Git initialization failed (is git installed?).');
    }

    // 4. Install Dependencies
    spinner.start('Installing backend dependencies (this may take a minute)...');
    try {
      execSync('npm install', { cwd: path.join(targetDir, 'server'), stdio: 'ignore' });
      spinner.succeed('Backend dependencies installed.');
    } catch (e) {
      spinner.fail('Failed to install backend dependencies. You may need to run npm install manually.');
    }

    spinner.start('Installing frontend dependencies (this may take a minute)...');
    try {
      execSync('npm install', { cwd: path.join(targetDir, 'client'), stdio: 'ignore' });
      spinner.succeed('Frontend dependencies installed.');
    } catch (e) {
      spinner.fail('Failed to install frontend dependencies. You may need to run npm install manually.');
    }

    // 5. Final Success Message
    console.log(`\n${chalk.green.bold('Success!')} Created ${chalk.cyan(projectName)} at ${targetDir}`);
    console.log('\nInside that directory, you can start the development servers:');
    
    console.log(`\n  ${chalk.cyan('cd')} ${projectName}/server`);
    console.log(`  ${chalk.cyan('npm run dev')}`);
    
    console.log(`\n  ${chalk.cyan('cd')} ${projectName}/client`);
    console.log(`  ${chalk.cyan('npm run dev')}`);
    
    console.log(`\nMake sure to check the ${chalk.yellow('CHANGES.md')} file before deploying!`);
    console.log(chalk.blue('\nHappy coding!\n'));

  } catch (error) {
    spinner.fail('An error occurred during project generation.');
    console.error(chalk.red(error));
    process.exit(1);
  }
};
