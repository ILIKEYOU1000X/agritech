import {Product} from '../db/models.js';import {crud} from './crud.js';
export default crud(Product,{own:false});
