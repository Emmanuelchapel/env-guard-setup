 import setup from "./core/setup/setup.mjs";
 import display_message from "./core/util/message/display_message.mjs";
 
 const env_guard_setup = (configOption) =>{
//  invoke the setup function
   const result = setup(configOption)
  //  invoke the display message function
  display_message(result)
}

export default env_guard_setup;
