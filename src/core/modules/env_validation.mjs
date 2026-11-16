// this module validate or check for empty enviroment variable
import { existsSync } from 'fs'
import dotenv from 'dotenv'
import file_system from '../util/file_system/file_system.mjs'

const env_validator = (path) => {
    // an array  to store the missing env variable value
    const missing = [];
    // invoke the existsSync fn to check if the env file exsite
    //    const  is_env_exist = existsSync(path)

    //     // check if env does not exist
    //     if (!is_env_exist) return;

    // Read the env file and parse it
    const env_Content = file_system(`${path}.env`, 'Read')
    // get the env file variable
    const env_variable = dotenv.parse(env_Content);




    for (const [key, value] of Object.entries(env_variable)) {

        if (value.trim() === "") {
            // add the key to the missing array
            missing.push(key);
        }

    }
    return {
        success: missing.length === 0,
        missing,
    }

    // check if the value of the env is empty

}

export default env_validator;