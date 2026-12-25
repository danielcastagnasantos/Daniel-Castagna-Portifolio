#!/usr/bin/env bash
# Mede o vídeo final. uso: scripts/validar.sh [video.mp4]
V=${1:-videos-finalizados/EP01_Superpoderes_FINAL.mp4}
echo "== formato"; ffprobe -v error -show_entries stream=codec_name,profile,width,height,pix_fmt,r_frame_rate,avg_frame_rate,nb_frames,sample_rate,channels,bit_rate:format=duration,size -of default=nw=1 "$V"
( echo "== quadros repetidos (md5 de cada quadro decodificado)"; ffmpeg -v error -threads 2 -i "$V" -an -f framemd5 - | grep -v '^#' | awk -F, '{gsub(/ /,"",$6); if($6==a){r++; if(!i)i=NR} else if(r){printf "%d repetidos a partir do quadro %d (%.2f s)\n",r,i-1,(i-1)/60; r=0;i=0} a=$6} END{if(r)printf "%d repetidos a partir do quadro %d (%.2f s)\n",r,i-1,(i-1)/60; print NR" quadros lidos"}' ) &
( ffmpeg -hide_banner -nostats -i "$V" -vn -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|LRA:|Peak:" | sed '1i == som' ) &
( ffmpeg -hide_banner -nostats -i "$V" -an -vf "scale=270:-2,blackdetect=d=0.1:pix_th=0.05,cropdetect=limit=0.02:round=2:reset=0" -f null - 2>&1 | grep -oE "black_start.*|crop=[0-9:]+" | sort | uniq -c | sort -rn | head -4 | sed '1i == preto e bordas (em 270x480)' ) &
wait
