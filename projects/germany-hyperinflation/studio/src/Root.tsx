// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import {P1, P1_TOTAL} from './doc/P1';
import {P2, P2_TOTAL} from './doc/P2';
import {P3, P3_TOTAL} from './doc/P3';
import {P4, P4_TOTAL} from './doc/P4';
import {P5, P5_TOTAL} from './doc/P5';
import {A1, A1_TOTAL} from './alb/A1';
import {ClayTest, CLAY_TEST_N} from './clay/Test';
import {B1, B1_TOTAL} from './alb/B1';
import {B11, B11_TOTAL} from './alb/B11';
import {B12, B12_TOTAL} from './alb/B12';
import {B13, B13_TOTAL} from './alb/B13';
import {B15, B15_TOTAL} from './alb/B15';
import {P2 as AP2, P2_TOTAL as AP2_TOTAL} from './alb/P2';
import {P3 as AP3, P3_TOTAL as AP3_TOTAL} from './alb/P3';
import {P4 as AP4, P4_TOTAL as AP4_TOTAL} from './alb/P4';
import {P5 as AP5, P5_TOTAL as AP5_TOTAL} from './alb/P5';
import {P6 as AP6, P6_TOTAL as AP6_TOTAL} from './alb/P6';
import {Mark, RailMap, RailLedger, RS_MAP, RS_LED} from './rail/Sample';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={960} height={540} />
  <Composition id="P1" component={P1} durationInFrames={P1_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="P2" component={P2} durationInFrames={P2_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="P3" component={P3} durationInFrames={P3_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="P4" component={P4} durationInFrames={P4_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="P5" component={P5} durationInFrames={P5_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="A1" component={A1} durationInFrames={A1_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="ClayTest" component={ClayTest} durationInFrames={CLAY_TEST_N * 120} fps={30} width={1920} height={1080} />
  <Composition id="B1" component={B1} durationInFrames={B1_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="B11" component={B11} durationInFrames={B11_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="B12" component={B12} durationInFrames={B12_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="B13" component={B13} durationInFrames={B13_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="B15" component={B15} durationInFrames={B15_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="AP2" component={AP2} durationInFrames={AP2_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="AP3" component={AP3} durationInFrames={AP3_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="AP4" component={AP4} durationInFrames={AP4_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="AP5" component={AP5} durationInFrames={AP5_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="AP6" component={AP6} durationInFrames={AP6_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="Mark" component={Mark} durationInFrames={30} fps={30} width={1920} height={1080} />
  <Composition id="RailMap" component={RailMap} durationInFrames={RS_MAP} fps={30} width={1920} height={1080} />
  <Composition id="RailLedger" component={RailLedger} durationInFrames={RS_LED} fps={30} width={1920} height={1080} />
</>);
