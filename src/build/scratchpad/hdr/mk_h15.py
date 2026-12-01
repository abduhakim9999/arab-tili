# h15 = h13[0:V] (bismillah + 4-bob) + 0.18 + H15ar + 0.25 (mk_h1314.py dagi h14 usuli; 01.12.2026)
import subprocess, re, json
S='/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/hdr'
exec(open(S+'/mk_h1314.py').read().split('cfg=json.load')[0])
cfg=json.load(open(S+'/hcfg.json'))
V=cfg['13'][1]
d15=prep(S+'/H15ar.mp3',5.97,7.37,S+'/_n15.wav')
run('ffmpeg','-v','error','-y','-i',S+'/h13.mp3','-i',S+'/_n15.wav','-filter_complex',
    '[0:a]atrim=0:%.3f,asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[a];'%V
    +sil(0.18)+'[s1];'+sil(0.25)+'[s2];[a][s1][1:a][s2]concat=n=4:v=0:a=1[o]','-map','[o]','-ac','1','-b:a','64k',S+'/h15.mp3')
cfg['15']=[3.2,V,round(V+0.18+d15,2)]
print(cfg['15'],dur(S+'/h15.mp3'))
json.dump(cfg,open(S+'/hcfg.json','w'))
