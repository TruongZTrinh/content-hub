import {Directory,Paths} from 'expo-file-system';
export function isManagedMedia(uri:string){
 const prefix=new Directory(Paths.document,'media').uri.replace(/\/$/,'')+'/';
 if(!uri.startsWith(prefix))return false;
 return /^[a-zA-Z0-9_-]+\.(mp4|mov|webp|png|jpe?g)$/i.test(uri.slice(prefix.length));
}
