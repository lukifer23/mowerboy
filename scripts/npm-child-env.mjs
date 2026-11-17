// npm exposes user configuration to lifecycle scripts as npm_config_* variables.
// npm 12 rejects allow-scripts when that user setting is inherited by a nested
// npm process because environment values are treated as project-scoped config.
// Let the nested process read the same setting from the user's .npmrc instead.
export function npmChildEnv(source = process.env) {
  const env = { ...source };
  for (const key of Object.keys(env)) {
    if (key.toLowerCase() === "npm_config_allow_scripts") delete env[key];
  }
  return env;
}
