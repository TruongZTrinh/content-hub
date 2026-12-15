// Translated from Stitch: media_processing_queue/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ProcessingQueue(){return (
<Frame header={<V id={"ProcessingQueue/header"} s={0}>
<V id={"ProcessingQueue/header.1"} s={77}>
<Action id={"ProcessingQueue/header.1.1"} s={174} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"ProcessingQueue/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"ProcessingQueue/header.1.2"} s={24}>
<T id={"ProcessingQueue/header.1.2.1"} s={176} value={"Processing Queue"} />
<T id={"ProcessingQueue/header.1.2.2"} s={177} value={"ACTIVE WHILE APP IS OPEN"} />
</V>
</V>
<V id={"ProcessingQueue/header.2"} s={7}>
<Action id={"ProcessingQueue/header.2.1"} s={423} label={"Clear Done"}>
<T id={"ProcessingQueue/header.2.1.1"} s={126} value={"Clear Done"} />
</Action>
<Action id={"ProcessingQueue/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"ProcessingQueue/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={null} dock={false}>
<V id={"ProcessingQueue/main"} s={147}>
<V id={"ProcessingQueue/main.1"} s={424}>
<V id={"ProcessingQueue/main.1.1"} s={299}>
<Picture id={"ProcessingQueue/main.1.1.1"} s={128} alt={"Active task preview"} fit="cover" />
<V id={"ProcessingQueue/main.1.1.2"} s={400}>
<V id={"ProcessingQueue/main.1.1.2.1"} s={53}>
<T id={"ProcessingQueue/main.1.1.2.1.1"} s={54} value={"Re-export: Saigon_Vlog.mp4"} />
<T id={"ProcessingQueue/main.1.1.2.1.2"} s={16} value={"78%"} />
</V>
<T id={"ProcessingQueue/main.1.1.2.2"} s={48} value={"Dest: Content Library · H.265"} />
</V>
</V>
<V id={"ProcessingQueue/main.1.2"} s={80}>
<V id={"ProcessingQueue/main.1.2.1"} s={81} />
</V>
<V id={"ProcessingQueue/main.1.3"} s={169}>
<Action id={"ProcessingQueue/main.1.3.1"} s={425} label={"Cancel Task"}>
<T id={"ProcessingQueue/main.1.3.1.1"} s={173} value={"Cancel Task"} />
</Action>
</V>
</V>
<V id={"ProcessingQueue/main.2"} s={171}>
<V id={"ProcessingQueue/main.2.1"} s={67}>
<Glyph id={"ProcessingQueue/main.2.1.1"} s={11} name={"hourglass_empty"} />
<V id={"ProcessingQueue/main.2.1.2"} s={24}>
<T id={"ProcessingQueue/main.2.1.2.1"} s={54} value={"Compress: Lotus_Raw.mkv"} />
<T id={"ProcessingQueue/main.2.1.2.2"} s={48} value={"Waiting in queue · ~195 MB"} />
</V>
</V>
<T id={"ProcessingQueue/main.2.2"} s={426} value={"QUEUED"} />
</V>
<V id={"ProcessingQueue/main.3"} s={171}>
<V id={"ProcessingQueue/main.3.1"} s={67}>
<Glyph id={"ProcessingQueue/main.3.1.1"} s={75} name={"check_circle"} />
<V id={"ProcessingQueue/main.3.1.2"} s={24}>
<T id={"ProcessingQueue/main.3.1.2.1"} s={54} value={"Lossless Cut: Valorant_Clutch.mp4"} />
<T id={"ProcessingQueue/main.3.1.2.2"} s={177} value={"Completed · Zero re-encode"} />
</V>
</V>
<Action id={"ProcessingQueue/main.3.2"} s={279} label={"Result"} target="ExportResult">
<T id={"ProcessingQueue/main.3.2.1"} s={232} value={"Result"} />
</Action>
</V>
<V id={"ProcessingQueue/main.4"} s={171}>
<V id={"ProcessingQueue/main.4.1"} s={67}>
<Glyph id={"ProcessingQueue/main.4.1.1"} s={427} name={"error"} />
<V id={"ProcessingQueue/main.4.1.2"} s={24}>
<T id={"ProcessingQueue/main.4.1.2.1"} s={54} value={"Merge: Reaction_Clips.mp4"} />
<T id={"ProcessingQueue/main.4.1.2.2"} s={428} value={"Audio sample rate mismatch"} />
</V>
</V>
<Action id={"ProcessingQueue/main.4.2"} s={275} label={"Retry"}>
<T id={"ProcessingQueue/main.4.2.1"} s={276} value={"Retry"} />
</Action>
</V>
</V>
</Frame>
);}
