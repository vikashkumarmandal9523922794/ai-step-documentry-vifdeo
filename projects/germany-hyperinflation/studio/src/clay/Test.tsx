import React from 'react';
import {Sequence} from 'remotion';
import * as S from './scenes';
const Q = [{t: 0, pos: [9, 2.2, 7.5] as any, at: [3, 1.3, 0] as any}, {t: 4, pos: [6, 1.9, 6] as any, at: [1, 1.4, -1] as any}];
const L: [string, React.ReactNode][] = [
  ['queue', <S.QueueShot keys={Q} />], ['shut', <S.QueueShot keys={Q} mode="shut" />], ['sold', <S.SoldShot />], ['sheep', <S.SheepShot />], ['jewel', <S.JewelShot />],
  ['promise', <S.PromiseShot />], ['two', <S.TwoThreeShot k1={0.5} k2={1} />], ['depot', <S.DepotShot tBreak={1.5} dur={4} />], ['crates', <S.CratesShot />], ['post', <S.PostShot />],
  ['gov', <S.GovShot tFlag={0.5} dur={4} />], ['door', <S.DoorShot dur={4} />], ['india', <S.IndiaShot />], ['coins', <S.CoinsShot />], ['boat', <S.BoatShot tSink={0.5} dur={4} />],
  ['compare', <S.CompareShot tIndia={0.3} />], ['bunker', <S.BunkerShot tPop={0.3} dur={4} />],
];
export const CLAY_TEST_N = L.length;
export const ClayTest: React.FC = () => <>{L.map(([k, n], i) => <Sequence key={k} from={i * 120} durationInFrames={120}>{n}</Sequence>)}</>;
