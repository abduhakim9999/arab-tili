# h16 = h10[0:3.2] (bismillah) + 0.2 + U5ar + 0.1 | + 0.18 + H16ar + 0.25 (mk_h1314.py usuli; 5-bob 1-darsi)
import subprocess, re, json
S='/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/hdr'
def run(*a): return subprocess.run(a,check=True,capture_output=True,text=True)
def dur(p): return float(run('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p).stdout)
def mean(p):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'mean_volume: (-?[\d.]+)',r).group(1))
TR='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,aformat=sample_rates=44100:channel_layouts=mono'
def prep(src, ref_from, ref_to, out):
    run('ffmpeg','-v','error','-y','-i',S+'/h10.mp3','-af','atrim=%.2f:%.2f'%(ref_from,ref_to),S+'/_ref.wav')
    run('ffmpeg','-v','error','-y','-i',src,'-af',TR,S+'/_t.wav')
    g=mean(S+'/_ref.wav')-mean(S+'/_t.wav')
    run('ffmpeg','-v','error','-y','-i',S+'/_t.wav','-af','volume=%.2fdB,alimiter=limit=0.95'%g,out)
    return dur(out)
def sil(t): return 'anullsrc=r=44100:cl=mono,atrim=0:%.2f'%t
cfg=json.load(open(S+'/hcfg.json'))
du=prep(S+'/U5ar.mp3',3.2,5.97,S+'/_u5.wav')
d16=prep(S+'/H16ar.mp3',5.97,7.37,S+'/_n16.wav')
V=round(3.2+0.2+du+0.1,2)
run('ffmpeg','-v','error','-y','-i',S+'/h10.mp3','-i',S+'/_u5.wav','-i',S+'/_n16.wav','-filter_complex',
    '[0:a]atrim=0:3.2,asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[a];'
    +sil(0.2)+'[s1];'+sil(0.1)+'[s2];'+sil(0.18)+'[s3];'+sil(0.25)+'[s4];'
    '[a][s1][1:a][s2][s3][2:a][s4]concat=n=7:v=0:a=1[o]','-map','[o]','-ac','1','-b:a','64k',S+'/h16.mp3')
cfg['16']=[3.2,V,round(V+0.18+d16,2)]
print(cfg['16'],dur(S+'/h16.mp3'))
json.dump(cfg,open(S+'/hcfg.json','w'))
