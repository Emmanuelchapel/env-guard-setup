import { describe, it, expect, afterEach } from "vitest";
import env_validator from '../src/core/modules/env_validation.mjs'
import {mkdtempSync, writeFileSync, rmSync} from 'fs'
import { tmpdir } from 'node:os';
import path from 'node:path';


const temporaryDirectories = [];

const creatEnvFile = (content) =>{
    // call the fn to create directory
    const directory = mkdtempSync(path.join(tmpdir(), 'env-guard-'))
    // push the directory to the 
    temporaryDirectories.push(directory);
    // variable to hold the path for the env file
    const envFilePath = path.join(directory, '.env')
    writeFileSync(envFilePath, content, 'utf-8')

    return envFilePath;

}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe("env_validator test", () => {
  
    it("passes when every enviroment variable has a value", () => {
        const envfile = creatEnvFile('API_URL=https://example.com')
         expect(env_validator(envfile)).toEqual({
          success:true,
          missing:[]
         })
    });
        
        

    it("reports variables with empty values", () => {
        const envfile = creatEnvFile('API_URL=')
         expect(env_validator(envfile)).toEqual({
          success:false,
          missing:['API_URL']
         })
    });

});