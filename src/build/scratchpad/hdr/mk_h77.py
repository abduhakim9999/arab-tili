# 77-dars: h75[0:7.58] (bismillah + 2-bob nomi) + raqam (Abdullah, listen/b77/H77ar.mp3)
import subprocess, re, json, os
S=os.path.dirname(os.path.abspath(__file__)); cfg=json.load(open(S+'/hcfg.json')); VA=cfg['75'][1]
def run(*a): return subprocess.run(a,check=True,capture_output=True,text=True)
def dur(p): return float(run('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p).stdout)
def mean(p,*ss):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats',*ss,'-i',p,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'mean_volume: (-?[\d.]+)',r).group(1))
t='/tmp/w/n77.wav'
run('ffmpeg','-v','error','-y','-i',S+'/../listen/b77/H77ar.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,aformat=sample_rates=44100:channel_layouts=mono',t)
g=mean(S+'/h75.mp3','-ss',str(VA))-mean(t)
run('ffmpeg','-v','error','-y','-i',S+'/h75.mp3','-i',t,'-filter_complex',
 '[0:a]atrim=0:%.3f,asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[a];anullsrc=r=44100:cl=mono,atrim=0:0.18[s];[1:a]volume=%.2fdB,alimiter=limit=0.95,aformat=sample_rates=44100:channel_layouts=mono[b];[a][s][b]concat=n=3:v=0:a=1[o]'%(VA,g),
 '-map','[o]','-ac','1','-b:a','64k',S+'/h77.mp3')
e=round(dur(S+'/h77.mp3'),2); cfg['77']=[3.2,VA,e]; json.dump(cfg,open(S+'/hcfg.json','w')); print(cfg['77'],'gain',round(g,1))
