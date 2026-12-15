/** Optional example: copy into the host Expo app only if these dependencies are available.
 * The UI source itself does not import either dependency. */
import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {LinearGradient} from 'expo-linear-gradient';
import type {ComponentProps} from 'react';
import type {Adapters} from '../src';
export const expoAdapters: Adapters = {
  icon: (name,size,color) => {
    const icon = name.replace(/_/g,'-');
    const valid = Object.prototype.hasOwnProperty.call(MaterialIcons.glyphMap, icon);
    return <MaterialIcons name={(valid?icon:'help-outline') as ComponentProps<typeof MaterialIcons>['name']} size={size} color={color}/>;
  },
  gradient: (colors,direction) => {
    const end = direction==='r'?{x:1,y:0}:direction==='t'?{x:0,y:0}:{x:1,y:1};
    const start=direction==='t'?{x:0,y:1}:{x:0,y:0};
    if(colors.length<2)return null;
    return <LinearGradient colors={colors as readonly [string,string,...string[]]} start={start} end={end} style={{flex:1}}/>;
  },
  // Set fontFamily to names actually loaded by your existing app. No font downloads at runtime.
};
