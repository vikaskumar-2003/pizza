 

 

export default {
    preset: "ts-jest/presets/default-esm",
    testEnvironment: "node",
    extensionsToTreatAsEsm: [".ts"],
    verbose:true,

    transform: {
        "^.+\\.tsx?$": [
            "ts-jest",
            {
                useESM: true,
                tsconfig: {
                    module: "ESNext",
                    moduleResolution: "Bundler",
                    esModuleInterop: true
                }
            }
        ]
    },

    moduleNameMapper: {
        "^(\\.{1,2}/.*)\\.js$": "$1"
    },
    
};
