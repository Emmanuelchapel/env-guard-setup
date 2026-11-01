// this module create a .gitignore file if need
import { existsSync, appendFileSync, link } from 'fs'
import file_system from '../util/file_system/file_system.mjs';
const create_gitignore_file = (file_path) => {
  //  check if gitignore exist in the root folder
  const is_exist = existsSync(`${file_path}.gitignore`);

  if (!is_exist) {
    /**call the file system function to create gitignore file and protect the .env file to advoid push it
     * to git
     *  */
    file_system(`${file_path}.gitignore`, 'Write', "# Ignore your file here\n.env")
    return { exists: false, created: true, Protected: true }
  }
  //   
  else {
    //  invoke the gitignore checker
    const checker = gitinore_checker(file_path)
    return { exists: true, created: false, Protected: checker }
  }

}


const gitinore_checker = (file_path) => {
  // call the file system function to read the gitignore file
  const gitignore_file_content = file_system(`${file_path}.gitignore`, 'Read');
  // split the spring

  const isEnvIgnored = gitignore_file_content.split(/\r?\n/)
    .some(line => line.trim() === '.env');



  // check if the .env file was not protected
  if (!isEnvIgnored) {
    // call the file system to protect or add the .env file to gitignore
    // appendFileSync(`${file_path}.gitignore`,'.\n.env\n')
    return false
  }

  else {

    return true
  }
}

export default create_gitignore_file;