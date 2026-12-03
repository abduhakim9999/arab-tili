# h100 = h99[0:V] (bismillah + 8-bob) + 0.18 + H100ar + 0.25 (mk_h15.py usuli; ovoz balandligi h99 dagi raqamga tenglanadi; 03.12.2026)
import subprocess, re, json
S='/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/hdr'
exec(open(S+'/mk_h1314.py').read().split('cfg=json.load')[0])
cfg=json.load(open(S+'/hcfg.json'))
V=cfg['99'][1]
run('ffmpeg','-v','error','-y','-i',S+'/h99.mp3','-af','atrim=%.2f:%.2f'%(V+0.18,cfg['99'][2]),S+'/_ref.wav')
run('ffmpeg','-v','error','-y','-i',S+'/H100ar.mp3','-af',TR,S+'/_t.wav')
g=mean(S+'/_ref.wav')-mean(S+'/_t.wav')
run('ffmpeg','-v','error','-y','-i',S+'/_t.wav','-af','volume=%.2fdB,alimiter=limit=0.95'%g,S+'/_n100.wav')
d=dur(S+'/_n100.wav')
run('ffmpeg','-v','error','-y','-i',S+'/h99.mp3','-i',S+'/_n100.wav','-filter_complex',
    '[0:a]atrim=0:%.3f,asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[a];'%V
    +sil(0.18)+'[s1];'+sil(0.25)+'[s2];[a][s1][1:a][s2]concat=n=4:v=0:a=1[o]','-map','[o]','-ac','1','-b:a','64k',S+'/h100.mp3')
cfg['100']=[3.2,V,round(V+0.18+d,2)]
print(cfg['100'],dur(S+'/h100.mp3'),'gain %.1f'%g)
json.dump(cfg,open(S+'/hcfg.json','w'))
