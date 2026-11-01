//  helper function  to manage files
import { writeFileSync, readFileSync}  from 'fs'

 const file_system = (file_path , operation, content) =>{
   
    // check for empty input 
    if (!file_path || !operation) return;
    // checking for write operation
    if(operation === 'Write'){
        // invoke the writeFileSync function to create the file
        writeFileSync(file_path, content)
    }

    if (operation === 'Read') {
       return readFileSync(file_path,'utf8');
    }
    
    
 
}

export default file_system


    // # check if it is a write operation.
    // if operation == "Write":
    //     # invoke the open function to create new file
    //     file = open(path, operation)
    //     # invoke the writelines function to add context to the file
    //     file.writelines(f'{content}')
    //     # check if it is a read operation
    //     if operation == "Read":
    //         # return the context
    //         return open(path, operation).readline()