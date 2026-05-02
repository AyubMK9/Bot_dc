const { glob } = require ("glob");
const { promisify } = require("util");
const proGlob = promisify(glob);

async function loadFiles(dirname) {
    const Files = await proGlob(
        `${process.cwd().replace(/\\/g, "/")}/${dirname}/**/*.js`
    );
    Files.forEach((File) => delete require.cache[require.resolve(File)]);
    return Files;
}

module.exports = {loadFiles}
