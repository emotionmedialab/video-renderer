import { transcribe, toCaptions } from "@remotion/install-whisper-cpp"; import { execFileSync } from "node:child_process"; import path from "node:path"; import fs from "node:fs";
fs.mkdirSync("out/_w",{recursive:true});
await Promise.all(process.argv.slice(2).map(async (r,i)=>{const [a,b]=r.split("-");const wav=path.resolve(`out/_w/l${i}.wav`);execFileSync("ffmpeg",["-y","-loglevel","error","-ss",a,"-to",b,"-i","public/vo/vo.src.mp3","-af","apad=pad_dur=1","-ar","16000","-ac","1","-c:a","pcm_s16le",wav]);
const o=await transcribe({inputPath:wav,whisperPath:"C:\\rw\\whisper",whisperCppVersion:"1.5.5",model:"small.en",tokenLevelTimestamps:true,printOutput:false});console.log(r,"|",toCaptions({whisperCppOutput:o}).captions.map(c=>c.text).join(""));}));
