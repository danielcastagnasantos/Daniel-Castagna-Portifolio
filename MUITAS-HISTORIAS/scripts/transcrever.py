"""Transcreve um áudio com tempos por palavra (faster-whisper). uso: transcrever.py audio saida.json"""
import sys,json,librosa
from faster_whisper import WhisperModel
y=librosa.load(sys.argv[1],sr=16000,mono=True)[0].astype('float32')
m=WhisperModel(sys.argv[3] if len(sys.argv)>3 else 'small',device='cpu',compute_type='int8',cpu_threads=2)
seg,_=m.transcribe(y,language='pt',word_timestamps=True)
w=[dict(t=x.word.strip(),a=round(float(x.start),3),b=round(float(x.end),3)) for s in seg for x in s.words]
json.dump(w,open(sys.argv[2],'w'),ensure_ascii=False)
print(' '.join(f"{x['a']}:{x['t']}" for x in w))
