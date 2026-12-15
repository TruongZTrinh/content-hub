import React,{useState} from 'react';
import {View,Text,Pressable,ScrollView,BackHandler} from 'react-native';
import {Provider} from './primitives';
import {QuickActionsSheet} from './QuickActionsSheet';
import {registry} from './screenRegistry';
import {screens} from './catalog.generated';
import type {ScreenId} from './catalog.generated';
import type {ScreenProps,Theme,Adapters} from './types';
export * from './types';
export {screens,actions,nodes} from './catalog.generated';
export type {ScreenId} from './catalog.generated';
export {palette} from './styles.generated';
export function ContentHubScreen(props:ScreenProps){const Screen=registry[props.screen];return <Provider key={props.screen} {...props}><Screen/><QuickActionsSheet/></Provider>;}
/** Development-only design gallery. Do not add to production navigation. */
export function ContentHubDesignPreview({initial='HomeWorkspace',adapters,insets}:{initial?:ScreenId;adapters?:Adapters;insets?:ScreenProps['insets']}){
 const [stack,setStack]=useState<ScreenId[]>([initial]); const screen=stack[stack.length-1];const [theme,setTheme]=useState<Theme>(screens[initial].defaultTheme);const [gallery,setGallery]=useState(false);const [overlay,setOverlay]=useState<string|null>(null);
 const navigate=(target:ScreenId)=>{setOverlay(null);setStack(v=>v[v.length-1]===target?v:[...v,target]);if(target==='LosslessVideoEditor')setTheme('dark');};
 React.useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(overlay){setOverlay(null);return true;}if(gallery){setGallery(false);return true;}if(stack.length>1){setStack(v=>v.slice(0,-1));return true;}return false;});return()=>sub.remove();},[overlay,gallery,stack.length]);
 return <View style={{flex:1}}><View style={{backgroundColor:'#173a33',paddingTop:insets?.top??0,paddingHorizontal:12,paddingBottom:4,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Pressable onPress={()=>setGallery(v=>!v)} style={{paddingVertical:8}}><Text style={{color:'white'}}>REFERENCE ONLY · {gallery?'Close gallery':'27 screens'}</Text></Pressable><Pressable onPress={()=>setTheme(t=>t==='dark'?'light':'dark')} style={{padding:8}}><Text style={{color:'white'}}>{theme==='dark'?'Light':'Dark'}</Text></Pressable></View>{gallery?<ScrollView>{(Object.keys(screens) as ScreenId[]).map(id=><Pressable key={id} onPress={()=>{navigate(id);setGallery(false);}} style={{padding:14,borderBottomWidth:.5,borderColor:'#ddd'}}><Text>{id}</Text></Pressable>)}</ScrollView>:<ContentHubScreen screen={screen} theme={theme} mode="reference" adapters={adapters} insets={{...insets,top:0,bottom:insets?.bottom??0}} overlayId={overlay} onOverlayChange={setOverlay} onNavigate={navigate} onThemeChange={setTheme}/>}</View>;
}
