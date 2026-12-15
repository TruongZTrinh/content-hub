/** Optional host development route (not production navigation). */
import React from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ContentHubDesignPreview} from '../src';
import {expoAdapters} from './expoAdapters';
export default function PreviewRoute(){
  const insets=useSafeAreaInsets();
  return <ContentHubDesignPreview adapters={expoAdapters} insets={insets}/>;
}
