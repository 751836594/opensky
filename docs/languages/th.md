[← ภาษา](README.md) · [English](../../README.md)

# Opensky · คู่มือเริ่มต้นใช้งาน

Opensky เป็นทางเลือกแบบโอเพนซอร์สที่ยังอยู่ในขั้นทดลอง ได้แรงบันดาลใจจาก [OpenAI Skydive](https://openai.com/index/meet-skydive/) คุณสั่งงานเดสก์ท็อปได้ด้วยเสียงหรือข้อความ

[ดาวน์โหลด](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [ดูวิดีโอสาธิต 33 วินาที](https://saadkamal.github.io/opensky/#demo)

1. บน Mac ให้เปิดไฟล์ DMG แล้วลาก Opensky ไปไว้ในโฟลเดอร์ **Applications** บน Windows ให้เรียกใช้ `Setup.exe` ส่วน Linux ให้ติดตั้งเครื่องมือเดสก์ท็อปที่จำเป็น แตกไฟล์ แล้วเรียกใช้ `./opensky`
2. ลองใช้ได้โดยไม่ต้องมีบัญชี เลือก **Skip for now** พิมพ์ `label สวัสดี` แล้วกด <kbd>Enter</kbd> คำว่า “สวัสดี” จะปรากฏบนหน้าจอชั่วครู่
3. ไปที่ **Settings → Connection** แล้วเลือก ChatGPT เพื่อเข้าสู่ระบบ หรือป้อนคีย์ API ของผู้ให้บริการ
4. ใน **Permissions** ให้ตรวจสอบสิทธิ์ **Desktop control** (บน Mac คือ **Accessibility**) และ **Screen capture** ส่วน **Microphone** จำเป็นเฉพาะเมื่อสั่งงานด้วยเสียง หากใช้บริการคลาวด์ ภาพหน้าจอและเสียงอาจถูกส่งไปยังผู้ให้บริการ

หากต้องการใช้คำสั่งหลายภาษา เช่น `เลื่อนลง` หรือเลือกภาษาใน **Settings → Connection → Language** ให้[สร้างแอปจากซอร์สโค้ด](../../README.md#build-from-source) ตัวติดตั้งรุ่น 0.6.0 ยังไม่มีสองฟีเจอร์นี้ ภาษาที่สั่งงานด้วยเสียงได้ขึ้นอยู่กับโมเดล

> เลือก **Stop** เพื่อจบเซสชัน หากระบบรองรับปุ่มลัดส่วนกลาง ให้กด <kbd>Esc</kbd> สองครั้งภายใน 1 วินาทีเพื่อหยุดงานและซ่อนแถบคำสั่ง
