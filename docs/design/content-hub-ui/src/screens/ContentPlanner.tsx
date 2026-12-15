// Translated from Stitch: content_planner/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ContentPlanner(){return (
<Frame header={<V id={"ContentPlanner/header"} s={0}>
<V id={"ContentPlanner/header.1"} s={77}>
<Action id={"ContentPlanner/header.1.1"} s={174} label={"Back to Publishing"} target="MultiAccountPublishing">
<Glyph id={"ContentPlanner/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"ContentPlanner/header.1.2"} s={24}>
<T id={"ContentPlanner/header.1.2.1"} s={176} value={"Content Planner"} />
<T id={"ContentPlanner/header.1.2.2"} s={177} value={"DECEMBER 2026 · REMINDERS"} />
</V>
</V>
<V id={"ContentPlanner/header.2"} s={7}>
<V id={"ContentPlanner/header.2.1"} s={499}>
<Action id={"ContentPlanner/header.2.1.1"} s={500} label={"Week"} selected>
<T id={"ContentPlanner/header.2.1.1.1"} s={87} value={"Week"} />
</Action>
<Action id={"ContentPlanner/header.2.1.2"} s={501} label={"Month"}>
<T id={"ContentPlanner/header.2.1.2.1"} s={90} value={"Month"} />
</Action>
</V>
<Action id={"ContentPlanner/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"ContentPlanner/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"ContentPlanner/footer"} s={196}>
<Action id={"ContentPlanner/footer.1"} s={197} label={"Plan New Content"} target="ContentPackageEditor">
<Glyph id={"ContentPlanner/footer.1.1"} s={198} name={"event_available"} />
<T id={"ContentPlanner/footer.1.2"} s={106} value={"Plan New Content"} />
</Action>
</V>} dock={false}>
<V id={"ContentPlanner/main"} s={178}>
<V id={"ContentPlanner/main.1"} s={502}>
<Action id={"ContentPlanner/main.1.1"} s={503} label={"Mon 14"}>
<T id={"ContentPlanner/main.1.1.1"} s={90} value={"Mon"} />
<T id={"ContentPlanner/main.1.1.2"} s={504} value={"14"} />
</Action>
<Action id={"ContentPlanner/main.1.2"} s={505} label={"Tue 15"}>
<T id={"ContentPlanner/main.1.2.1"} s={506} value={"Tue"} />
<T id={"ContentPlanner/main.1.2.2"} s={507} value={"15"} />
</Action>
<Action id={"ContentPlanner/main.1.3"} s={503} label={"Wed 16"}>
<T id={"ContentPlanner/main.1.3.1"} s={90} value={"Wed"} />
<T id={"ContentPlanner/main.1.3.2"} s={504} value={"16"} />
</Action>
<Action id={"ContentPlanner/main.1.4"} s={503} label={"Thu 17"}>
<T id={"ContentPlanner/main.1.4.1"} s={90} value={"Thu"} />
<T id={"ContentPlanner/main.1.4.2"} s={504} value={"17"} />
</Action>
<Action id={"ContentPlanner/main.1.5"} s={503} label={"Fri 18"}>
<T id={"ContentPlanner/main.1.5.1"} s={90} value={"Fri"} />
<T id={"ContentPlanner/main.1.5.2"} s={504} value={"18"} />
</Action>
<Action id={"ContentPlanner/main.1.6"} s={503} label={"Sat 19"}>
<T id={"ContentPlanner/main.1.6.1"} s={90} value={"Sat"} />
<T id={"ContentPlanner/main.1.6.2"} s={504} value={"19"} />
</Action>
<Action id={"ContentPlanner/main.1.7"} s={503} label={"Sun 20"}>
<T id={"ContentPlanner/main.1.7.1"} s={90} value={"Sun"} />
<T id={"ContentPlanner/main.1.7.2"} s={504} value={"20"} />
</Action>
</V>
<V id={"ContentPlanner/main.2"} s={30}>
<V id={"ContentPlanner/main.2.1"} s={14}>
<T id={"ContentPlanner/today-heading"} s={15} value={"Today · Dec 15 (2)"} />
<T id={"ContentPlanner/main.2.1.2"} s={90} value={"Manual publish reminder"} />
</V>
<V id={"ContentPlanner/main.2.2"} s={508}>
<Picture id={"ContentPlanner/main.2.2.1"} s={128} alt={"Desk setup"} fit="cover" />
<V id={"ContentPlanner/main.2.2.2"} s={400}>
<V id={"ContentPlanner/main.2.2.2.1"} s={53}>
<T id={"ContentPlanner/main.2.2.2.1.1"} s={54} value={"Góc làm việc TPT 2026"} />
<T id={"ContentPlanner/main.2.2.2.1.2"} s={55} value={"Ready"} />
</V>
<T id={"ContentPlanner/main.2.2.2.2"} s={16} value={"19:30 · @tpt.tech · Technology"} />
</V>
</V>
<V id={"ContentPlanner/main.2.3"} s={508}>
<Picture id={"ContentPlanner/main.2.3.1"} s={128} alt={"Valorant clutch"} fit="cover" />
<V id={"ContentPlanner/main.2.3.2"} s={400}>
<V id={"ContentPlanner/main.2.3.2.1"} s={53}>
<T id={"ContentPlanner/main.2.3.2.1.1"} s={54} value={"Valorant_Clutch_Lotus.mp4"} />
<T id={"ContentPlanner/main.2.3.2.1.2"} s={165} value={"Needs Cut"} />
</V>
<T id={"ContentPlanner/main.2.3.2.2"} s={135} value={"21:00 · @ptplay.vn · Gaming"} />
</V>
</V>
</V>
<V id={"ContentPlanner/main.3"} s={509}>
<V id={"ContentPlanner/main.3.1"} s={24}>
<T id={"ContentPlanner/main.3.1.1"} s={227} value={"Missed Plan · Dec 14"} />
<T id={"ContentPlanner/main.3.1.2"} s={134} value={"Saigon_Night_Vlog_02.mp4 (@tpt.vlog)"} />
</V>
<Action id={"ContentPlanner/main.3.2"} s={510} label={"Reschedule"} target="MultiAccountPublishing">
<T id={"ContentPlanner/main.3.2.1"} s={194} value={"Reschedule"} />
</Action>
</V>
</V>
</Frame>
);}
