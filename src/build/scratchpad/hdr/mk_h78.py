# h78 = h98[0:3.2] (bismillah) + 0.18 + U3k2ar (2-kitob 3-bob) + 0.18 + H78ar + 0.25 (mk_h102.py usuli; 23.12.2026, 3-bob boshi)
import subprocess, re, json
S='/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/hdr'
exec(open(S+'/mk_h1314.py').read().split('cfg=json.load')[0])
cfg=json.load(open(S+'/hcfg.json'))
c98=cfg['98']; c77=cfg['77']
run('ffmpeg','-v','error','-y','-i',S+'/h98.mp3','-af','atrim=%.2f:%.2f'%(3.2+0.18,c98[1]),S+'/_refb.wav')
run('ffmpeg','-v','error','-y','-i',S+'/h77.mp3','-af','atrim=%.2f:%.2f'%(c77[1]+0.18,c77[2]),S+'/_refn.wav')
out=[]
for nm,ref in (('U3k2ar','_refb'),('H78ar','_refn')):
    run('ffmpeg','-v','error','-y','-i',S+'/'+nm+'.mp3','-af',TR,S+'/_t.wav')
    g=mean(S+'/'+ref+'.wav')-mean(S+'/_t.wav')
    run('ffmpeg','-v','error','-y','-i',S+'/_t.wav','-af','volume=%.2fdB,alimiter=limit=0.95'%g,S+'/_n'+nm+'.wav')
    out.append(dur(S+'/_n'+nm+'.wav')); print(nm,'gain %.1f'%g,'dur %.2f'%out[-1])
run('ffmpeg','-v','error','-y','-i',S+'/h98.mp3','-i',S+'/_nU3k2ar.wav','-i',S+'/_nH78ar.wav','-filter_complex',
    '[0:a]atrim=0:3.2,asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[a];'
    +sil(0.18)+'[s1];'+sil(0.18)+'[s2];'+sil(0.25)+'[s3];[a][s1][1:a][s2][2:a][s3]concat=n=6:v=0:a=1[o]','-map','[o]','-ac','1','-b:a','64k',S+'/h78.mp3')
V=round(3.2+0.18+out[0],2)
cfg["78"]=[3.2,V,round(V+0.18+out[1],2)]
print(cfg["78"],dur(S+'/h78.mp3'))
json.dump(cfg,open(S+'/hcfg.json','w'))
