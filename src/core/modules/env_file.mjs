// this module is responsible for creating the env file if not exist
import { existsSync } from 'fs'
import file_system from '../util/file_system/file_system.mjs'

const create_env_file = (file_path) => {

    const do_env_exist = existsSync(`${file_path}.env`)
    // check if the env file does not exist
    if (!do_env_exist) {
        //  invoke the file system helper function to create the file.
        file_system(`${file_path}.env`, 'Write', '# Your environment variables goes hear')
        return true
    }
    else {
        return false
    }


}


export default create_env_file


