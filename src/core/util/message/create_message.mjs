// helper function to create message 

 const create_message = ({details =[], actions =[]}) =>{
    //  check if the detail contains an error
    const hasErrors = details.some((item) => item.status === 'error');
    // check if the details contains warning
    const hasWarnings = details.some((item) => item.status === 'warning');
    return{
        status: hasErrors ? 'error': hasWarnings? 'warning': 'success',
        title: hasErrors
      ? "[ENV] Configuration completed with errors."
      : hasWarnings
        ? "[ENV] Configuration completed with warnings."
        : "[ENV] Configuration completed successfully.",
    details,
    actions
    }

}


export default create_message