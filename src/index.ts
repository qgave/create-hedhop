#!/usr/bin/env node

import fs from 'fs-extra';
import path from 'path';
import { spawn } from 'child_process';
import prompts from 'prompts';
import { fileURLToPath } from 'url';
import { red, green, bold } from 'kolorist';

async function init() {
    const defaultTargetDir = 'hedhop-project';
    const targetDir = process.argv.slice(2).find(arg => !arg.startsWith('-'));
    const skipInstall = process.argv.includes('--no-install');

    const result = await prompts([
        {
            type: targetDir ? null : 'text',
            name: 'projectName',
            message: 'Project name:',
            initial: defaultTargetDir,
        },
        {
            type: skipInstall ? null : 'toggle',
            name: 'install',
            message: 'Install dependencies?',
            initial: true,
            active: 'yes',
            inactive: 'no',
        },
    ], {
        onCancel: () => {
            throw new Error(red('✖') + ' Operation cancelled');
        },
    });

    const projectName = targetDir || result.projectName;

    const install = skipInstall ? false : result.install;
    const root = path.join(process.cwd(), projectName);

    if (fs.existsSync(root)) {
        console.error(red(`\nError: Target directory "${projectName}" already exists.`));
        process.exit(1);
    }

    console.log(`\nScaffolding project in ${bold(root)}...`);


    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    // templates are copied to dist/templates during build or we assume structure relative to this file
    // In dev/src structure it's ../templates
    // In dist it's ../templates
    const templateDir = path.resolve(__dirname, '../templates/default');

    if (!fs.existsSync(templateDir)) {
        console.error(red(`\nError: Template directory not found at ${templateDir}`));
        process.exit(1);
    }


    fs.copySync(templateDir, root);


    const pkgPath = path.join(root, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
    pkg.name = projectName;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));

    // Rename _gitignore to .gitignore (npm publish renames .gitignore to .npmignore otherwise)
    const gitignorePath = path.join(root, '_gitignore');
    if (fs.existsSync(gitignorePath)) {
        fs.moveSync(gitignorePath, path.join(root, '.gitignore'));
    }

    console.log(green(`\nDone. Now run:\n`));
    console.log(`  cd ${projectName}`);
    if (install) {
        console.log(green(`\nInstalling dependencies...`));
        const child = spawn('npm', ['install'], {
            cwd: root,
            stdio: 'inherit',
            shell: true
        });

        child.on('close', (code) => {
            if (code !== 0) {
                console.error(red(`\nFailed to install dependencies.`));
                return;
            }
            console.log(green(`\nDone. Now run:\n`));
            console.log(`  cd ${projectName}`);
            console.log(`  npm run dev`);
        });
    } else {
        console.log(green(`\nDone. Now run:\n`));
        console.log(`  cd ${projectName}`);
        console.log(`  npm install`);
        console.log(`  npm run dev`);
    }
}

init().catch((e) => {
    console.error(e);
});
