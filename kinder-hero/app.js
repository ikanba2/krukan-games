/* ฮีโร่จิ๋วผจญภัย 3 เกาะ · KruKan.in.th · สร้างด้วย tools/kinder-hero/build.py */
const Catalog = {"version":3,"note":"แค็ตตาล็อกเกมฮีโร่จิ๋ว ป.1–6 (แยกจาก Techno Arena) แก้ผ่าน tools/make_sets.py และ tools/make_catalog_primary.py","xp":{"perCourse":1000,"chapter":{"prac":40,"battle":30,"pre":10,"postPass":30,"postScore":20,"workGraded":50,"workPending":20},"final":150,"postPassAt":60},"level":{"div":25,"max":60},"grind":{"secs":300,"stageBase":4,"stageStep":1,"quiz":3,"runMax":30,"dayMax":60},"lesson":{"expShare":0.5,"tpShare":0.5,"floorExp":75,"floorTp":30},"duel":{"start":1000,"k":28,"perDay":10,"tpWin":3,"tpLose":1,"weekWin":3,"weekLose":1},"leagues":[{"id":"bronze","name":"Bronze","th":"บรอนซ์","min":0,"color":"#d08a52"},{"id":"silver","name":"Silver","th":"ซิลเวอร์","min":1050,"color":"#c8d4e6"},{"id":"gold","name":"Gold","th":"โกลด์","min":1150,"color":"#ffd34f"},{"id":"platinum","name":"Platinum","th":"แพลทินัม","min":1250,"color":"#5ef2d6"},{"id":"diamond","name":"Diamond","th":"ไดมอนด์","min":1350,"color":"#7fb4ff"},{"id":"legend","name":"Legend","th":"ตำนาน","min":1450,"color":"#ff5cc8"}],"slots":[{"id":"base","th":"ร่างและใบหน้า"},{"id":"hair","th":"ทรงผม"},{"id":"hat","th":"หมวก"},{"id":"top","th":"เสื้อ/ชุด"},{"id":"bottom","th":"ท่อนล่าง"},{"id":"shoes","th":"รองเท้า"},{"id":"back","th":"ของสะพายหลัง"},{"id":"acc","th":"ของแต่งหน้า"}],"partPrice":{"base":0,"hair":60,"hat":90,"top":120,"bottom":90,"shoes":60,"back":110,"acc":50},"weapons":[{"id":"Dagger","th":"มีดสั้นไบต์","hand":"main","style":"blade","price":0,"atk":0.95,"spd":1.15,"range":1.9},{"id":"Bow_Wooden","th":"ธนูไม้สัญญาณ","hand":"both","style":"ranged","price":0,"atk":0.9,"spd":1.0,"range":9},{"id":"Orb_Data","th":"คทาข้อมูล","hand":"both","style":"magic","price":0,"atk":0.92,"spd":1.0,"range":8,"code":true},{"id":"Twin_Blade","th":"ดาบคู่สายลม","hand":"both","style":"dual","twin":true,"mesh":"Claymore","scale":0.6,"tint":"#2fd3c4","tintK":0.7,"price":0,"atk":0.9,"spd":1.15,"range":1.9},{"id":"Axe_Small","th":"ขวานพิกเซล","hand":"main","style":"blade","price":120,"atk":1.05,"spd":1.0,"range":2.0},{"id":"Dagger_2","th":"มีดทองคำ","hand":"main","style":"blade","price":140,"atk":1.02,"spd":1.2,"range":1.9},{"id":"Hammer_Small","th":"ค้อนดีบัก","hand":"main","style":"blade","price":150,"atk":1.08,"spd":0.92,"range":2.0},{"id":"Twin_Fang","th":"เขี้ยวคู่ทองคำ","hand":"both","style":"dual","twin":true,"mesh":"Dagger_2","scale":1.25,"price":150,"atk":1.02,"spd":1.2,"range":1.85,"grant":"offhand:Dagger_Off"},{"id":"Axe","th":"ขวานศึกเซิร์ฟเวอร์","hand":"main","style":"blade","price":200,"atk":1.14,"spd":0.9,"range":2.2},{"id":"Bow_Wooden2","th":"ธนูพรานแบนด์วิดท์","hand":"both","style":"ranged","price":120,"atk":0.94,"spd":1.05,"range":9.5},{"id":"Staff_Crystal","th":"คทาคริสตัลควอนตัม","hand":"both","style":"magic","price":180,"atk":1.03,"spd":0.95,"range":9,"code":true},{"id":"Claymore","th":"ดาบใหญ่ไบนารี","hand":"both","style":"great","price":220,"atk":1.35,"spd":0.8,"range":2.7},{"id":"Bow_Golden","th":"ธนูทองเฟิร์มแวร์","hand":"both","style":"ranged","price":240,"atk":0.98,"spd":1.05,"range":10},{"id":"Axe_Double","th":"ขวานคู่โอเวอร์คล็อก","hand":"both","style":"great","price":260,"atk":1.48,"spd":0.76,"range":2.6},{"id":"Hammer_Double","th":"ค้อนยักษ์คอมไพล์","hand":"both","style":"great","price":280,"atk":1.54,"spd":0.72,"range":2.6},{"id":"Twin_Shade","th":"ดาบคู่เงาควอนตัม","hand":"both","style":"dual","twin":true,"mesh":"Claymore","scale":0.66,"tint":"#7a3cff","tintK":0.7,"price":280,"atk":1.04,"spd":1.18,"range":2.0},{"id":"Staff_Nova","th":"คทาโนวาซูเปอร์โนวา","hand":"both","style":"magic","price":300,"atk":1.18,"spd":0.95,"range":10,"code":true},{"id":"Bow_Evil","th":"ธนูไวรัสสีเลือด","hand":"both","style":"ranged","price":300,"atk":1.05,"spd":1.0,"range":10},{"id":"Scythe","th":"เคียวคอมไพเลอร์","hand":"both","style":"great","price":320,"atk":1.46,"spd":0.85,"range":2.9}],"offhands":[{"id":"none","th":"มือว่าง","price":0,"def":0,"block":false},{"id":"Shield_Round","th":"โล่กลมพิทักษ์","price":0,"def":0.1,"block":true},{"id":"Shield_Round_2","th":"โล่กลมขาวไฟร์วอลล์","price":140,"def":0.12,"block":true},{"id":"Shield_Heater","th":"โล่หยดน้ำแอนตี้ไวรัส","price":160,"def":0.14,"block":true},{"id":"Shield_Heater_2","th":"โล่เหล็กเข้ารหัส","price":180,"def":0.16,"block":true},{"id":"Shield_Celtic_Golden","th":"โล่ทองเคลติก","price":260,"def":0.18,"block":true},{"id":"Dagger_Off","th":"มีดมือรอง","mesh":"Dagger","price":150,"atk":0.1,"def":0,"block":false,"dual":true,"legacy":true},{"id":"Orb_Off","th":"ลูกแก้วเสริมพลัง","code":true,"price":160,"atk":0.06,"def":0.06,"block":false}],"forge":{"max":5,"price":[80,140,220,320,450],"atk":0.05,"names":["มาตรฐาน","นีออน","พลาสมา","ทองคำ","ควอนตัม","ตำนาน"],"glow":["#9fb3c8","#38e8ff","#7b6cff","#ffd34f","#ff4fd8","#ffffff"]},"dyes":[{"id":"none","th":"สีเดิม","hex":"","price":0},{"id":"cyan","th":"ฟ้านีออน","hex":"#29d9ff","price":40},{"id":"pink","th":"ชมพูไรเดอร์","hex":"#ff3fa4","price":40},{"id":"violet","th":"ม่วงจักรวาล","hex":"#8b5cff","price":40},{"id":"lime","th":"เขียวไบต์","hex":"#7dff5a","price":40},{"id":"amber","th":"ส้มอำพัน","hex":"#ffab2e","price":40},{"id":"crimson","th":"แดงเพลิง","hex":"#ff3b4e","price":40},{"id":"ice","th":"ขาวน้ำแข็ง","hex":"#dff6ff","price":50},{"id":"night","th":"ดำราตรี","hex":"#2a2f45","price":50},{"id":"teal","th":"เขียวทะเล","hex":"#19c9a6","price":40},{"id":"sky","th":"น้ำเงินฟ้า","hex":"#3d7bff","price":40},{"id":"rose","th":"ทองชมพู","hex":"#ffb3c8","price":50}],"finishes":[{"id":"matte","th":"การ์ตูนมาตรฐาน","price":0},{"id":"chrome","th":"โครเมียม","price":160},{"id":"gold","th":"ทองคำ","price":260},{"id":"holo","th":"โฮโลแกรม","price":320},{"id":"obsidian","th":"หินออบซิเดียน","price":300},{"id":"crystal","th":"คริสตัล","price":380}],"auras":[{"id":"none","th":"ไม่มี","price":0},{"id":"frost","th":"เกล็ดน้ำแข็ง","color":"#9fe8ff","price":150},{"id":"flame","th":"เปลวเพลิง","color":"#ff7a2e","price":150},{"id":"volt","th":"สายฟ้า","color":"#fff06a","price":170},{"id":"leaf","th":"ใบไม้ผลิ","color":"#7dff8a","price":150},{"id":"void","th":"ความว่างเปล่า","color":"#b26bff","price":220},{"id":"star","th":"ฝุ่นดาว","color":"#ffe9a8","price":260}],"trails":[{"id":"cyan","th":"ฟ้า","color":"#38e8ff","price":0},{"id":"pink","th":"ชมพู","color":"#ff4fb8","price":60},{"id":"gold","th":"ทอง","color":"#ffd34f","price":60},{"id":"green","th":"เขียว","color":"#6dff8e","price":60},{"id":"violet","th":"ม่วง","color":"#a77bff","price":60},{"id":"white","th":"ขาวแสง","color":"#ffffff","price":90}],"families":[{"id":"CS","th":"เทคโนโลยี","match":["เทคโนโลยี","วิทยาการ","P"],"color":"#38b6ff","icon":"IT"},{"id":"MATH","th":"คณิตศาสตร์","match":["คณิต","MATH"],"color":"#ff4fb8","icon":"123"},{"id":"GEN","th":"วิชาอื่น","match":[],"color":"#a77bff","icon":"A"}],"skills":[{"id":"loop_strike","family":"GEN","th":"ฟันวนสามรอบ","desc":"พุ่งฟันวนซ้ำ 3 รอบ เหมือนคำสั่งทำซ้ำ","unlock":40,"cd":9,"kind":"dash3","power":0.75},{"id":"maker_turret","family":"GEN","th":"ป้อมยิงนักประดิษฐ์","desc":"สร้างป้อมยิงอัตโนมัติ 7 วินาที","unlock":100,"cd":14,"kind":"turret","power":0.35},{"id":"firewall","family":"GEN","th":"วงไฟป้องกัน","desc":"วงไฟเผาศัตรูรอบตัว","unlock":170,"cd":11,"kind":"ring","power":0.22},{"id":"vector_lance","family":"GEN","th":"ลำแสงเส้นตรง","desc":"ลำแสงพุ่งตรงทะลุทุกอย่าง","unlock":250,"cd":10,"kind":"beam","power":1.5},{"id":"if_shield","family":"GEN","th":"โล่เงื่อนไข","desc":"ถ้าโดนโจมตีภายใน 3 วินาที สะท้อนความเสียหายกลับ","unlock":340,"cd":13,"kind":"reflect","power":1.2},{"id":"proto_wall","family":"GEN","th":"กำแพงต้นแบบ","desc":"ตั้งกำแพงกันกระสุนและดันศัตรูออก","unlock":440,"cd":12,"kind":"wall","power":0.4},{"id":"packet_storm","family":"GEN","th":"ลูกบอลตามเป้า","desc":"ยิงลูกพลังติดตามเป้า 6 ลูก","unlock":550,"cd":12,"kind":"homing","power":0.38},{"id":"prime_crit","family":"GEN","th":"สามทีแรงพิเศษ","desc":"การโจมตี 3 ครั้งถัดไปแรงพิเศษแน่นอน","unlock":670,"cd":14,"kind":"crit3","power":1.0},{"id":"nova","family":"GEN","th":"Nova Burst","desc":"ระเบิดพลังรอบตัว ผลักศัตรูกระเด็น","unlock":800,"cd":10,"kind":"nova","power":1.1},{"id":"recover","family":"GEN","th":"Recover","desc":"ฟื้นพลังชีวิต 18%","unlock":950,"cd":16,"kind":"heal","power":0.18}],"ults":{"blade":{"th":"ฟันฟ้าผ่า","desc":"กระโดดฟันลงพื้นเกิดคลื่นกระแทก"},"great":{"th":"ทุบแผ่นดิน","desc":"ทุบพื้นแตก ศัตรูรอบตัวลอยขึ้น"},"magic":{"th":"ฝนดาวตก","desc":"เรียกดาวตก 5 ลูกถล่มเป้าหมาย"},"ranged":{"th":"ฝนธนูแสง","desc":"ห่าธนูแสงตกลงรอบเป้าหมาย"},"dual":{"th":"ระบำเงา","desc":"หายตัวฟันรอบเป้า 6 ครั้ง"}},"names":{"bad":["ควย","เหี้ย","สัส","มึง","กู","ส้นตีน","หี","แตด","fuck","shit","bitch"]},"chars":[{"id":"student_m","th":"นักเรียนชาย","note":"เสื้อขาว กางเกงขาสั้น พร้อมเป้ไปเรียน","need":0,"parts":["base","hair","top","bottom","shoes","back"],"g":{"body":"body_classic","head":"head_sunny","skin":"#EDB894","eyes":"#3B2A24","fit":"classic","hair":{"part":"hair_tousled","color":"#2B2630","colors":{}},"top":{"part":"top_tshirt","colors":{"primary":"#FBF8F3","secondary":"#FBF8F3","accent":"#2F3E6E"}},"bottom":{"part":"bottom_shorts","colors":{"primary":"#A9855A","secondary":"#6E5334"}},"shoes":{"part":"shoes_sneakers","colors":{"primary":"#7A5230","secondary":"#FBF8F3","accent":"#FBF8F3"}},"back":{"part":"back_backpack","colors":{"primary":"#3D7BFF","secondary":"#2F3E6E","accent":"#F6D272","metal":"#E8C15A"}}}},{"id":"student_f","th":"นักเรียนหญิง","note":"เสื้อขาว กระโปรงพลีต ใส่แว่นตั้งใจเรียน","need":0,"parts":["base","hair","top","bottom","shoes","back","acc"],"g":{"body":"body_classic","head":"head_dreamy","skin":"#F8CFB2","eyes":"#3B2A24","fit":"classic","hair":{"part":"hair_bob","color":"#3B2A24","colors":{}},"top":{"part":"top_tshirt","colors":{"primary":"#FBF8F3","secondary":"#FBF8F3","accent":"#2F3E6E"}},"bottom":{"part":"bottom_skirt","colors":{"primary":"#2F3E6E","secondary":"#FBF8F3"}},"shoes":{"part":"shoes_sneakers","colors":{"primary":"#3C3F4A","secondary":"#FBF8F3","accent":"#FBF8F3"}},"back":{"part":"back_backpack","colors":{"primary":"#F4A6C1","secondary":"#B8577A","accent":"#FBF8F3","metal":"#E8C15A"}},"acc":{"part":"face_glasses","colors":{"metal":"#C0392B"}}}},{"id":"explorer","th":"นักสำรวจป่า","note":"หมวกปีกกว้างกับเป้ใบโต พร้อมออกผจญภัย","need":60,"parts":["base","hair","hat","top","bottom","shoes","back"],"g":{"body":"body_classic","head":"head_sunny","skin":"#D9A074","eyes":"#4A3220","fit":"classic","hair":{"part":"hair_tousled","color":"#6B4431","colors":{}},"hat":{"part":"hat_explorer","colors":{"primary":"#E9D9A8","secondary":"#8C5A3C","accent":"#EE7B6C"}},"top":{"part":"top_tunic","colors":{"primary":"#C9B26B","secondary":"#7A8C4A","accent":"#EE7B6C","metal":"#E8C15A"}},"bottom":{"part":"bottom_cargo","colors":{"primary":"#6F8246","secondary":"#4E5E30","metal":"#E8C15A"}},"shoes":{"part":"shoes_boots","colors":{"primary":"#8C5A3C","secondary":"#5A3A22","metal":"#E8C15A","accent":"#E9D9A8"}},"back":{"part":"back_backpack","colors":{"primary":"#E08A3C","secondary":"#8C5A3C","accent":"#F6D272","metal":"#E8C15A"}}}},{"id":"chef","th":"เชฟอารมณ์ดี","note":"หมวกเชฟสูงกับหนวดโค้ง","need":120,"parts":["base","hair","hat","top","bottom","shoes","acc"],"g":{"body":"body_chubby","head":"head_cheeky","skin":"#EDB894","eyes":"#3B2A24","fit":"chubby","hair":{"part":"hair_curly","color":"#6B4431","colors":{}},"hat":{"part":"hat_chef","colors":{"primary":"#FBF8F3","secondary":"#E84C3D"}},"top":{"part":"top_chef","colors":{"primary":"#FBF8F3","secondary":"#E84C3D","accent":"#E84C3D"}},"bottom":{"part":"bottom_pants","colors":{"primary":"#3E4A63","secondary":"#FBF8F3"}},"shoes":{"part":"shoes_sneakers","colors":{"primary":"#E84C3D","secondary":"#FBF8F3","accent":"#FBF8F3"}},"acc":{"part":"face_mustache","colors":{}}}},{"id":"ranger","th":"พรานธนู","note":"เสื้อพรานกับกระบอกลูกธนู","need":200,"parts":["base","hair","top","bottom","shoes","back"],"g":{"body":"body_slim","head":"head_scamp","skin":"#E3AE88","eyes":"#2F6B45","fit":"slim","hair":{"part":"hair_ponytail","color":"#7A3F24","colors":{"accent":"#E84C3D"}},"top":{"part":"top_tunic","colors":{"primary":"#3F8F5A","secondary":"#2C6441","accent":"#F6D272","metal":"#E8C15A"}},"bottom":{"part":"bottom_shorts","colors":{"primary":"#EADDBE","secondary":"#8C5A3C"}},"shoes":{"part":"shoes_boots","colors":{"primary":"#8C5A3C","secondary":"#5A3A22","metal":"#E8C15A","accent":"#F6D272"}},"back":{"part":"back_quiver","colors":{"primary":"#8C5A3C","secondary":"#E84C3D","accent":"#FBF8F3","metal":"#E8C15A"}}}},{"id":"winter","th":"สาวหมวกไหมพรม","note":"เสื้อไหมพรมอุ่น ๆ กับหมวกปอมปอม","need":300,"parts":["base","hair","hat","top","bottom","shoes","back"],"g":{"body":"body_classic","head":"head_dreamy","skin":"#F8CFB2","eyes":"#2F4F86","fit":"classic","hair":{"part":"hair_braids","color":"#E8B04A","colors":{"accent":"#E84C3D"}},"hat":{"part":"hat_beanie","colors":{"primary":"#E84C3D","secondary":"#FBF8F3","accent":"#FBF8F3"}},"top":{"part":"top_sweater","colors":{"primary":"#58B7C9","secondary":"#FBF8F3","accent":"#E84C3D"}},"bottom":{"part":"bottom_skirt","colors":{"primary":"#3E5C9A","secondary":"#FBF8F3"}},"shoes":{"part":"shoes_boots","colors":{"primary":"#C98A4E","secondary":"#F6EDDF","metal":"#E8C15A","accent":"#F6EDDF"}},"back":{"part":"back_teddy","colors":{"primary":"#C98A4E","secondary":"#F6EDDF","accent":"#E84C3D"}}}},{"id":"pirate","th":"โจรสลัดร่าเริง","note":"เสื้อคลุมกัปตันกับผ้าปิดตา","need":420,"parts":["base","hair","hat","top","bottom","shoes","acc"],"g":{"body":"body_classic","head":"head_scamp","skin":"#DDA07A","eyes":"#3F6B3A","fit":"classic","hair":{"part":"hair_braids","color":"#C9563F","colors":{"accent":"#E8C15A"}},"hat":{"part":"hat_pirate","colors":{"primary":"#2A2D3A","secondary":"#E8C15A","accent":"#FBF8F3"}},"top":{"part":"top_pirate","colors":{"primary":"#C0392B","secondary":"#F6EDDF","accent":"#E8C15A","metal":"#E8C15A"}},"bottom":{"part":"bottom_puffy","colors":{"primary":"#2F3E6E","secondary":"#F6EDDF"}},"shoes":{"part":"shoes_boots","colors":{"primary":"#3A2A22","secondary":"#26222A","accent":"#8C5A3C","metal":"#E8C15A"}},"acc":{"part":"face_eyepatch","colors":{}}}},{"id":"space","th":"นักบินอวกาศ","note":"ชุดอวกาศพร้อมจรวดสะพายหลัง","need":560,"parts":["base","hair","hat","top","bottom","shoes","back"],"g":{"body":"body_classic","head":"head_sunny","skin":"#A0694A","eyes":"#3B2A24","fit":"classic","hair":{"part":"hair_buns","color":"#26222A","colors":{}},"hat":{"part":"hat_space","colors":{"primary":"#FBF8F3","secondary":"#FF8A3C","accent":"#3D7BFF","metal":"#C9D3E0"}},"top":{"part":"top_spacesuit","colors":{"primary":"#FBF8F3","secondary":"#FF8A3C","accent":"#3D7BFF","metal":"#C9D3E0"}},"bottom":{"part":"bottom_pants","colors":{"primary":"#FBF8F3","secondary":"#FF8A3C"}},"shoes":{"part":"shoes_space","colors":{"primary":"#FF8A3C","secondary":"#FBF8F3","metal":"#C9D3E0","accent":"#3D7BFF"}},"back":{"part":"back_jetpack","colors":{"primary":"#3D7BFF","secondary":"#FBF8F3","accent":"#FF8A3C","metal":"#C9D3E0"}}}},{"id":"wizard","th":"จอมเวทดารา","note":"ชุดคลุมยาวกับปีกขนนก","need":720,"parts":["base","hair","hat","top","shoes","back"],"g":{"body":"body_slim","head":"head_dreamy","skin":"#E3AE88","eyes":"#6A4C93","fit":"slim","hair":{"part":"hair_long","color":"#F4A6C1","colors":{}},"hat":{"part":"hat_wizard","colors":{"primary":"#5B3FA8","secondary":"#E8C15A","accent":"#F6D272"}},"top":{"part":"top_robe","colors":{"primary":"#5B3FA8","secondary":"#3A2A78","accent":"#F6D272"}},"shoes":{"part":"shoes_curly","colors":{"primary":"#3A2A78","secondary":"#E8C15A","accent":"#F6D272"}},"back":{"part":"back_wings","colors":{"primary":"#FBF8F3","secondary":"#B6E3F4","accent":"#F6D272"}}},"dress":true},{"id":"knight","th":"อัศวินกล้า","note":"เกราะเหล็กเต็มตัวกับผ้าคลุมแดง","need":900,"parts":["base","hair","hat","top","bottom","shoes","back"],"g":{"body":"body_classic","head":"head_sunny","skin":"#F8CFB2","eyes":"#2F4F86","fit":"classic","hair":{"part":"hair_tousled","color":"#E2B566","colors":{}},"hat":{"part":"hat_knight","colors":{"metal":"#B9C4D6","accent":"#E84C3D","secondary":"#E8C15A"}},"top":{"part":"top_armor","colors":{"metal":"#B9C4D6","primary":"#2F5FC4","secondary":"#E8C15A","accent":"#E8C15A"}},"bottom":{"part":"bottom_armor","colors":{"primary":"#2F5FC4","metal":"#B9C4D6","secondary":"#E8C15A"}},"shoes":{"part":"shoes_sabatons","colors":{"metal":"#B9C4D6","secondary":"#2F5FC4","accent":"#E8C15A"}},"back":{"part":"back_cape","colors":{"primary":"#D8342A","secondary":"#F6D272","metal":"#E8C15A"}}}},{"id":"royal","th":"ราชาตัวน้อย","note":"มงกุฎทองกับผ้าคลุมแดง","need":1200,"parts":["base","hair","hat","top","bottom","shoes","back","acc"],"g":{"body":"body_chubby","head":"head_cheeky","skin":"#F8CFB2","eyes":"#3B2A24","fit":"chubby","hair":{"part":"hair_long","color":"#E6E1DA","colors":{}},"hat":{"part":"hat_crown","colors":{"metal":"#E8C15A","accent":"#E84C3D","secondary":"#6A4C93"}},"top":{"part":"top_pirate","colors":{"primary":"#6A4C93","secondary":"#FBF8F3","accent":"#E8C15A","metal":"#E8C15A"}},"bottom":{"part":"bottom_pants","colors":{"primary":"#4B5A8C","secondary":"#E8C15A"}},"shoes":{"part":"shoes_sabatons","colors":{"metal":"#E8C15A","secondary":"#6A4C93","accent":"#FBF8F3"}},"back":{"part":"back_cape","colors":{"primary":"#C0392B","secondary":"#FBF8F3","metal":"#E8C15A"}},"acc":{"part":"face_beard","colors":{}}}}],"dyeSlots":["hair","hat","top","bottom","shoes","back"],"starter":[{"code":"P-DEMO","title":"บทเรียนเทคโนโลยี","family":"CS","xp":150}],"team":{"tpWin":3,"tpLose":1,"bxpWin":12,"bxpLose":5,"secs":150},"mini":{"bxp":8,"tp":2,"perDay":6}};
const ArenaCfg = {};
const KH_DATA = {"num":{"say":{"hello":"hello","map":"map","cats":"cats","locked":"locked","learn":"learn","next":"tapnext","speak":"speak","mic":"mic","yours":"yours","spoke":"spoke","trace":"trace","tracemore":"tracemore","wrong":["wrong1","wrong2","wrong3"],"again":"again","praise":["pr1","pr2","pr3","pr4","pr5","pr6","pr7","pr8"],"win":"win1","win3":"win3","n_learn":"n_learn","n_count":"n_count","n_listen":"n_listen","t_intro":"t_intro","t_match":"t_match","s_hint":"s_hint","add_intro":"add_intro","sub_intro":"sub_intro","plus":"plus","minus":"minus","howadd":"howadd","howsub":"howsub","eq":"eq","n":["n0","n1","n2","n3","n4","n5","n6","n7","n8","n9","n10","n11","n12","n13","n14","n15","n16","n17","n18","n19","n20","n21","n22","n23","n24","n25","n26","n27","n28","n29","n30","n31","n32","n33","n34","n35","n36","n37","n38","n39","n40","n41","n42","n43","n44","n45","n46","n47","n48","n49","n50","n51","n52","n53","n54","n55","n56","n57","n58","n59","n60","n61","n62","n63","n64","n65","n66","n67","n68","n69","n70","n71","n72","n73","n74","n75","n76","n77","n78","n79","n80","n81","n82","n83","n84","n85","n86","n87","n88","n89","n90","n91","n92","n93","n94","n95","n96","n97","n98","n99","n100","n101","n102","n103","n104","n105","n106","n107","n108","n109","n110","n111","n112","n113","n114","n115","n116","n117","n118","n119","n120","n121","n122","n123","n124","n125","n126","n127","n128","n129","n130","n131","n132","n133","n134","n135","n136","n137","n138","n139","n140","n141","n142","n143","n144","n145","n146","n147","n148","n149","n150","n151","n152","n153","n154","n155","n156"]},"items":{"n1":{"g":"1","n":1,"obj":"apple"},"t1":{"g":"๑","n":1,"ar":"1","obj":"egg"},"n2":{"g":"2","n":2,"obj":"star"},"t2":{"g":"๒","n":2,"ar":"2","obj":"fish"},"n3":{"g":"3","n":3,"obj":"ball"},"t3":{"g":"๓","n":3,"ar":"3","obj":"orange"},"n4":{"g":"4","n":4,"obj":"flower"},"t4":{"g":"๔","n":4,"ar":"4","obj":"duck"},"n5":{"g":"5","n":5,"obj":"egg"},"t5":{"g":"๕","n":5,"ar":"5","obj":"strawberry"},"n6":{"g":"6","n":6,"obj":"fish"},"t6":{"g":"๖","n":6,"ar":"6","obj":"bee"},"n7":{"g":"7","n":7,"obj":"orange"},"t7":{"g":"๗","n":7,"ar":"7","obj":"apple"},"n8":{"g":"8","n":8,"obj":"duck"},"t8":{"g":"๘","n":8,"ar":"8","obj":"star"},"n9":{"g":"9","n":9,"obj":"strawberry"},"t9":{"g":"๙","n":9,"ar":"9","obj":"ball"},"n10":{"g":"10","n":10,"obj":"bee"},"t10":{"g":"๑๐","n":10,"ar":"10","obj":"flower"}},"objs":["apple","star","ball","flower","egg","fish","orange","duck","strawberry","bee"]},"thai":{"say":{"hello":"hello","map":"map","cats":"cats","locked":"locked","learn":"learn","next":"tapnext","speak":"speak","mic":"mic","yours":"yours","spoke":"spoke","trace":"trace","tracemore":"tracemore","wrong":["wrong1","wrong2","wrong3"],"again":"again","praise":["pr1","pr2","pr3","pr4","pr5","pr6","pr7","pr8"],"win":"win1","win3":"win3","c_listen":"c_listen","c_read":"c_read","v_listen":"v_listen","w_learn":"w_learn","w_listen":"w_listen","w_read":"w_read"},"items":{"c01":{"g":"ก","pic":"chicken","a":"cn01"},"c02":{"g":"ข","pic":"egg","a":"cn02"},"c03":{"g":"ฃ","pic":"bottle","a":"cn03"},"c04":{"g":"ค","pic":"buffalo","a":"cn04"},"c05":{"g":"ฅ","pic":"person","a":"cn05"},"c06":{"g":"ฆ","pic":"bell","a":"cn06"},"c07":{"g":"ง","pic":"snake","a":"cn07"},"c08":{"g":"จ","pic":"plate","a":"cn08"},"c09":{"g":"ฉ","pic":"cymbals","a":"cn09"},"c10":{"g":"ช","pic":"elephant","a":"cn10"},"c11":{"g":"ซ","pic":"chain","a":"cn11"},"c12":{"g":"ฌ","pic":"tree","a":"cn12"},"c13":{"g":"ญ","pic":"woman","a":"cn13"},"c14":{"g":"ฎ","pic":"chada","a":"cn14"},"c15":{"g":"ฏ","pic":"goad","a":"cn15"},"c16":{"g":"ฐ","pic":"pedestal","a":"cn16"},"c17":{"g":"ฑ","pic":"montho","a":"cn17"},"c18":{"g":"ฒ","pic":"oldman","a":"cn18"},"c19":{"g":"ณ","pic":"novice","a":"cn19"},"c20":{"g":"ด","pic":"child","a":"cn20"},"c21":{"g":"ต","pic":"turtle","a":"cn21"},"c22":{"g":"ถ","pic":"sack","a":"cn22"},"c23":{"g":"ท","pic":"soldier","a":"cn23"},"c24":{"g":"ธ","pic":"flag","a":"cn24"},"c25":{"g":"น","pic":"mouse","a":"cn25"},"c26":{"g":"บ","pic":"leaf","a":"cn26"},"c27":{"g":"ป","pic":"fish","a":"cn27"},"c28":{"g":"ผ","pic":"bee","a":"cn28"},"c29":{"g":"ฝ","pic":"lid","a":"cn29"},"c30":{"g":"พ","pic":"tray","a":"cn30"},"c31":{"g":"ฟ","pic":"tooth","a":"cn31"},"c32":{"g":"ภ","pic":"junk","a":"cn32"},"c33":{"g":"ม","pic":"horse","a":"cn33"},"c34":{"g":"ย","pic":"giant","a":"cn34"},"c35":{"g":"ร","pic":"boat","a":"cn35"},"c36":{"g":"ล","pic":"monkey","a":"cn36"},"c37":{"g":"ว","pic":"ring","a":"cn37"},"c38":{"g":"ศ","pic":"pavilion","a":"cn38"},"c39":{"g":"ษ","pic":"hermit","a":"cn39"},"c40":{"g":"ส","pic":"tiger","a":"cn40"},"c41":{"g":"ห","pic":"chest","a":"cn41"},"c42":{"g":"ฬ","pic":"kite","a":"cn42"},"c43":{"g":"อ","pic":"basin","a":"cn43"},"c44":{"g":"ฮ","pic":"owl","a":"cn44"},"v_aa":{"g":"-า","vowel":1,"a":"vn_aa","snd":"vs_aa","trace":"า"},"v_ii":{"g":"-ี","vowel":1,"a":"vn_ii","snd":"vs_ii","trace":null},"v_uu":{"g":"-ู","vowel":1,"a":"vn_uu","snd":"vs_uu","trace":null},"v_oo":{"g":"โ-","vowel":1,"a":"vn_oo","snd":"vs_oo","trace":"โ"},"v_a":{"g":"-ะ","vowel":1,"a":"vn_a","snd":"vs_a","trace":"ะ"},"v_i":{"g":"-ิ","vowel":1,"a":"vn_i","snd":"vs_i","trace":null},"v_u":{"g":"-ุ","vowel":1,"a":"vn_u","snd":"vs_u","trace":null},"v_ee":{"g":"เ-","vowel":1,"a":"vn_ee","snd":"vs_ee","trace":"เ"},"v_aae":{"g":"แ-","vowel":1,"a":"vn_aae","snd":"vs_aae","trace":"แ"},"v_ai2":{"g":"ไ-","vowel":1,"a":"vn_ai2","snd":"vs_ai2","trace":"ไ"},"v_ai1":{"g":"ใ-","vowel":1,"a":"vn_ai1","snd":"vs_ai1","trace":"ใ"},"v_ao":{"g":"เ-า","vowel":1,"a":"vn_ao","snd":"vs_ao","trace":null},"w01":{"g":"กา","pic":"crow","a":"w01","spell":"w01s"},"w02":{"g":"ตา","pic":"eye","a":"w02","spell":"w02s"},"w03":{"g":"ขา","pic":"leg","a":"w03","spell":"w03s"},"w04":{"g":"นา","pic":"ricefield","a":"w04","spell":"w04s"},"w05":{"g":"ปู","pic":"crab","a":"w05","spell":"w05s"},"w06":{"g":"งู","pic":"snake","a":"w06","spell":"w06s"},"w07":{"g":"หู","pic":"ear","a":"w07","spell":"w07s"},"w08":{"g":"ยา","pic":"medicine","a":"w08","spell":"w08s"},"w09":{"g":"มือ","pic":"hand","a":"w09","spell":"w09s"},"w10":{"g":"ผี","pic":"ghost","a":"w10","spell":"w10s"},"w11":{"g":"ชา","pic":"tea","a":"w11","spell":"w11s"},"w12":{"g":"ไฟ","pic":"fire","a":"w12","spell":"w12s"}},"objs":[]},"abc":{"say":{"hello":"hello","map":"map","cats":"cats","locked":"locked","learn":"learn","next":"tapnext","speak":"speak","mic":"mic","yours":"yours","spoke":"spoke","trace":"trace","tracemore":"tracemore","wrong":["wrong1","wrong2","wrong3"],"again":"again","praise":["pr1","pr2","pr3","pr4","pr5","pr6","pr7","pr8"],"win":"win1","win3":"win3","l_listen":"l_listen","l_read":"l_read","e_listen":"e_listen","e_read":"e_read","means":"means"},"items":{"l_a":{"g":"A","lo":"a","pic":"apple","a":"ltr_a","isfor":"for_a","word":"e_apple"},"l_b":{"g":"B","lo":"b","pic":"ball","a":"ltr_b","isfor":"for_b","word":"e_ball"},"l_c":{"g":"C","lo":"c","pic":"cat","a":"ltr_c","isfor":"for_c","word":"e_cat"},"l_d":{"g":"D","lo":"d","pic":"dog","a":"ltr_d","isfor":"for_d","word":"e_dog"},"l_e":{"g":"E","lo":"e","pic":"egg","a":"ltr_e","isfor":"for_e","word":"e_egg"},"l_f":{"g":"F","lo":"f","pic":"fish","a":"ltr_f","isfor":"for_f","word":"e_fish"},"l_g":{"g":"G","lo":"g","pic":"goat","a":"ltr_g","isfor":"for_g","word":"e_goat"},"l_h":{"g":"H","lo":"h","pic":"hat","a":"ltr_h","isfor":"for_h","word":"e_hat"},"l_i":{"g":"I","lo":"i","pic":"ice_cream","a":"ltr_i","isfor":"for_i","word":"e_ice_cream"},"l_j":{"g":"J","lo":"j","pic":"juice","a":"ltr_j","isfor":"for_j","word":"e_juice"},"l_k":{"g":"K","lo":"k","pic":"kite","a":"ltr_k","isfor":"for_k","word":"e_kite"},"l_l":{"g":"L","lo":"l","pic":"lion","a":"ltr_l","isfor":"for_l","word":"e_lion"},"l_m":{"g":"M","lo":"m","pic":"monkey","a":"ltr_m","isfor":"for_m","word":"e_monkey"},"l_n":{"g":"N","lo":"n","pic":"nose","a":"ltr_n","isfor":"for_n","word":"e_nose"},"l_o":{"g":"O","lo":"o","pic":"orange","a":"ltr_o","isfor":"for_o","word":"e_orange"},"l_p":{"g":"P","lo":"p","pic":"pig","a":"ltr_p","isfor":"for_p","word":"e_pig"},"l_q":{"g":"Q","lo":"q","pic":"queen","a":"ltr_q","isfor":"for_q","word":"e_queen"},"l_r":{"g":"R","lo":"r","pic":"rabbit","a":"ltr_r","isfor":"for_r","word":"e_rabbit"},"l_s":{"g":"S","lo":"s","pic":"sun","a":"ltr_s","isfor":"for_s","word":"e_sun"},"l_t":{"g":"T","lo":"t","pic":"tiger","a":"ltr_t","isfor":"for_t","word":"e_tiger"},"l_u":{"g":"U","lo":"u","pic":"umbrella","a":"ltr_u","isfor":"for_u","word":"e_umbrella"},"l_v":{"g":"V","lo":"v","pic":"van","a":"ltr_v","isfor":"for_v","word":"e_van"},"l_w":{"g":"W","lo":"w","pic":"water","a":"ltr_w","isfor":"for_w","word":"e_water"},"l_x":{"g":"X","lo":"x","pic":"xylophone","a":"ltr_x","isfor":"for_x","word":"e_xylophone"},"l_y":{"g":"Y","lo":"y","pic":"yoyo","a":"ltr_y","isfor":"for_y","word":"e_yo_yo"},"l_z":{"g":"Z","lo":"z","pic":"zebra","a":"ltr_z","isfor":"for_z","word":"e_zebra"},"e_cat":{"g":"cat","pic":"cat","a":"e_cat","th":"th_cat"},"e_dog":{"g":"dog","pic":"dog","a":"e_dog","th":"th_dog"},"e_bird":{"g":"bird","pic":"bird","a":"e_bird","th":"th_bird"},"e_fish":{"g":"fish","pic":"fish","a":"e_fish","th":"th_fish"},"e_apple":{"g":"apple","pic":"apple","a":"e_apple","th":"th_apple"},"e_banana":{"g":"banana","pic":"banana","a":"e_banana","th":"th_banana"},"e_egg":{"g":"egg","pic":"egg","a":"e_egg","th":"th_egg"},"e_milk":{"g":"milk","pic":"milk","a":"e_milk","th":"th_milk"},"e_eyes":{"g":"eyes","pic":"eyes","a":"e_eyes","th":"th_eyes"},"e_nose":{"g":"nose","pic":"nose","a":"e_nose","th":"th_nose"},"e_mouth":{"g":"mouth","pic":"mouth","a":"e_mouth","th":"th_mouth"},"e_hands":{"g":"hands","pic":"hands","a":"e_hands","th":"th_hands"},"e_ball":{"g":"ball","pic":"ball","a":"e_ball","th":"th_ball"},"e_car":{"g":"car","pic":"car","a":"e_car","th":"th_car"},"e_book":{"g":"book","pic":"book","a":"e_book","th":"th_book"},"e_hat":{"g":"hat","pic":"hat","a":"e_hat","th":"th_hat"},"e_red":{"g":"red","pic":"red","a":"e_red","th":"th_red"},"e_blue":{"g":"blue","pic":"color_blue","a":"e_blue","th":"th_blue"},"e_yellow":{"g":"yellow","pic":"yellow","a":"e_yellow","th":"th_yellow"},"e_green":{"g":"green","pic":"green","a":"e_green","th":"th_green"}},"objs":[]},"read":{"say":{"hello":"hello","map":"map","cats":"cats","locked":"locked","learn":"learn","next":"tapnext","speak":"speak","mic":"mic","yours":"yours","spoke":"spoke","trace":"trace","tracemore":"tracemore","wrong":["wrong1","wrong2","wrong3"],"again":"again","praise":["pr1","pr2","pr3","pr4","pr5","pr6","pr7","pr8"],"win":"win1","win3":"win3","c_listen":"c_listen","c_read":"c_read","v_listen":"v_listen","w_learn":"w_learn","w_listen":"w_listen","w_read":"w_read","p_w_learn":"read/p_w_learn","p_w_hear":"read/p_w_hear","p_w_w2pic":"read/p_w_w2pic","p_sen_learn":"read/p_sen_learn","p_sen_pic":"read/p_sen_pic","p_build":"read/p_build","h_1":"read/h_1","h_2":"read/h_2","h_3":"read/h_3","h_4":"read/h_4","h_5":"read/h_5","h_6":"read/h_6","h_7":"read/h_7","h_8":"read/h_8","h_9":"read/h_9","h_10":"read/h_10","m_pv_learn":"read/m_pv_learn","m_h_learn":"read/m_h_learn","m_pv_ask":"read/m_pv_ask","m_hear":"read/m_hear","m_read":"read/m_read","m_add_learn":"read/m_add_learn","m_sub_learn":"read/m_sub_learn","m_carry":"read/m_carry","m_borrow":"read/m_borrow","m_col_ask":"read/m_col_ask","m_col_hint":"read/m_col_hint","m_carry_hint":"read/m_carry_hint","m_borrow_hint":"read/m_borrow_hint","e2_learn":"read/e2_learn","e2_listen":"read/e2_listen","e2_read":"read/e2_read","e2_spell":"read/e2_spell","e2_write":"read/e2_write","e2_write_more":"read/e2_write_more","e2_sent":"read/e2_sent","e2_sen_learn":"read/e2_sen_learn","e2_sen_pic":"read/e2_sen_pic","e2_sen_read":"read/e2_sen_read","e2_not_here":"read/e2_not_here","e2_cap":"read/e2_cap","e2_good":"read/e2_good","col_red":"read/col_red","col_yellow":"read/col_yellow","col_blue":"read/col_blue","col_green":"read/col_green","col_orange":"read/col_orange","col_purple":"read/col_purple","col_pink":"read/col_pink","col_brown":"read/col_brown","col_black":"read/col_black","col_white":"read/col_white","k_col_learn":"read/k_col_learn","k_col_hear":"read/k_col_hear","k_col_read":"read/k_col_read","k_col_pic":"read/k_col_pic","k_mix_learn":"read/k_mix_learn","k_col_mix":"read/k_col_mix","k_mix_ro":"read/k_mix_ro","k_mix_bg":"read/k_mix_bg","k_mix_rb":"read/k_mix_rb","k_mix_rw":"read/k_mix_rw","k_paint":"read/k_paint","k_sort":"read/k_sort","p_broke":"read/p_broke","p_tour_island":"read/p_tour_island","p_tour_topic":"read/p_tour_topic","p_tour_stone":"read/p_tour_stone","p_tour_mode":"read/p_tour_mode","p_tour_done":"read/p_tour_done","p_read_again":"read/p_read_again","p_look_again":"read/p_look_again","p_topic":"read/p_topic","p_map":"read/p_map","p_mode":"read/p_mode","p_bub":"read/p_bub","p_bub3":"read/p_bub3","p_mem":"read/p_mem","p_mem_ok":"read/p_mem_ok","p_gender":"read/p_gender","p_shop":"read/p_shop","p_buy":"read/p_buy","p_need":"read/p_need"},"words":{"ตา":{"st":"eye","parts":[["ต","c"],["า","v"]]},"กา":{"st":"crow","parts":[["ก","c"],["า","v"]]},"ขา":{"st":"leg","parts":[["ข","c"],["า","v"]]},"นา":{"st":"ricefield","parts":[["น","c"],["า","v"]]},"ยา":{"st":"medicine","parts":[["ย","c"],["า","v"]]},"ชา":{"st":"tea","parts":[["ช","c"],["า","v"]]},"ปู":{"st":"crab","parts":[["ป","c"],["ู","v"]]},"งู":{"st":"snake","parts":[["ง","c"],["ู","v"]]},"หู":{"st":"ear","parts":[["ห","c"],["ู","v"]]},"ผี":{"st":"ghost","parts":[["ผ","c"],["ี","v"]]},"ปี":{"st":"calendar","parts":[["ป","c"],["ี","v"]]},"สี":{"st":"crayons","parts":[["ส","c"],["ี","v"]]},"มือ":{"st":"hand","parts":[["ม","c"],["ื","v"],["อ","v"]]},"เสือ":{"st":"tiger","parts":[["เ","v"],["ส","c"],["ื","v"],["อ","v"]]},"เรือ":{"st":"boat","parts":[["เ","v"],["ร","c"],["ื","v"],["อ","v"]]},"โบ":{"st":"bow","parts":[["โ","v"],["บ","c"]]},"แพ":{"st":"raft","parts":[["แ","v"],["พ","c"]]},"ลา":{"st":"donkey","parts":[["ล","c"],["า","v"]]},"เตา":{"st":"stove","parts":[["เ","v"],["ต","c"],["า","v"]]},"เสา":{"st":"pole","parts":[["เ","v"],["ส","c"],["า","v"]]},"เขา":{"st":"mountain","parts":[["เ","v"],["ข","c"],["า","v"]]},"ไฟ":{"st":"fire","parts":[["ไ","v"],["ฟ","c"]]},"ใบ":{"st":"leaf","parts":[["ใ","v"],["บ","c"]]},"ดำ":{"st":"black","parts":[["ด","c"],["ำ","v"]]},"วัว":{"st":"cow","parts":[["ว","c"],["ั","v"],["ว","v"]]},"หัว":{"st":"head","parts":[["ห","c"],["ั","v"],["ว","v"]]},"บัว":{"st":"lotus","parts":[["บ","c"],["ั","v"],["ว","v"]]},"แพะ":{"st":"goat","parts":[["แ","v"],["พ","c"],["ะ","v"]]},"แกะ":{"st":"sheep","parts":[["แ","v"],["ก","c"],["ะ","v"]]},"เกาะ":{"st":"island","parts":[["เ","v"],["ก","c"],["า","v"],["ะ","v"]]},"เงาะ":{"st":"rambutan","parts":[["เ","v"],["ง","c"],["า","v"],["ะ","v"]]},"เท":{"st":"pour","parts":[["เ","v"],["ท","c"]]},"ไก่":{"st":"chicken","parts":[["ไ","v"],["ก","c"],["่","t"]]},"ไข่":{"st":"egg","parts":[["ไ","v"],["ข","c"],["่","t"]]},"แม่":{"st":"mother","parts":[["แ","v"],["ม","c"],["่","t"]]},"พ่อ":{"st":"father","parts":[["พ","c"],["่","t"],["อ","v"]]},"ม้า":{"st":"horse","parts":[["ม","c"],["้","t"],["า","v"]]},"ป่า":{"st":"forest","parts":[["ป","c"],["่","t"],["า","v"]]},"ป้า":{"st":"aunt","parts":[["ป","c"],["้","t"],["า","v"]]},"น้า":{"st":"uncle","parts":[["น","c"],["้","t"],["า","v"]]},"เสื่อ":{"st":"mat","parts":[["เ","v"],["ส","c"],["ื","v"],["่","t"],["อ","v"]]},"เสื้อ":{"st":"shirt","parts":[["เ","v"],["ส","c"],["ื","v"],["้","t"],["อ","v"]]},"ผ้า":{"st":"cloth","parts":[["ผ","c"],["้","t"],["า","v"]]},"ห้า":{"st":"five","parts":[["ห","c"],["้","t"],["า","v"]]},"เก้า":{"st":"nine","parts":[["เ","v"],["ก","c"],["้","t"],["า","v"]]},"เต่า":{"st":"turtle","parts":[["เ","v"],["ต","c"],["่","t"],["า","v"]]},"ข้าว":{"st":"rice","parts":[["ข","c"],["้","t"],["า","v"],["ว","f"]]},"น้ำ":{"st":"water","parts":[["น","c"],["้","t"],["ำ","v"]]},"หมู":{"st":"pig","parts":[["ห","c"],["ม","c"],["ู","v"]]},"หมา":{"st":"dog","parts":[["ห","c"],["ม","c"],["า","v"]]},"ข่า":{"st":"galangal","parts":[["ข","c"],["่","t"],["า","v"]]},"ค่า":{"st":"coins","parts":[["ค","c"],["่","t"],["า","v"]]},"เก่า":{"st":"old","parts":[["เ","v"],["ก","c"],["่","t"],["า","v"]]},"ขี่":{"st":"ride","parts":[["ข","c"],["ี","v"],["่","t"]]},"กางเกง":{"st":"pants","parts":[["ก","c"],["า","v"],["ง","f"],["เ","x"],["ก","f"],["ง","f"]]},"ลิง":{"st":"monkey","parts":[["ล","c"],["ิ","v"],["ง","f"]]},"ยุง":{"st":"mosquito","parts":[["ย","c"],["ุ","v"],["ง","f"]]},"ถุง":{"st":"sack","parts":[["ถ","c"],["ุ","v"],["ง","f"]]},"ลุง":{"st":"olduncle","parts":[["ล","c"],["ุ","v"],["ง","f"]]},"ทาง":{"st":"road","parts":[["ท","c"],["า","v"],["ง","f"]]},"หาง":{"st":"tail","parts":[["ห","c"],["า","v"],["ง","f"]]},"ยาง":{"st":"tire","parts":[["ย","c"],["า","v"],["ง","f"]]},"จาน":{"st":"plate","parts":[["จ","c"],["า","v"],["น","f"]]},"กิน":{"st":"eat","parts":[["ก","c"],["ิ","v"],["น","f"]]},"ดิน":{"st":"soil","parts":[["ด","c"],["ิ","v"],["น","f"]]},"หิน":{"st":"rock","parts":[["ห","c"],["ิ","v"],["น","f"]]},"บิน":{"st":"fly","parts":[["บ","c"],["ิ","v"],["น","f"]]},"ยืน":{"st":"stand","parts":[["ย","c"],["ื","v"],["น","f"]]},"นอน":{"st":"sleep","parts":[["น","c"],["อ","v"],["น","f"]]},"พาน":{"st":"tray","parts":[["พ","c"],["า","v"],["น","f"]]},"ดม":{"st":"smell","parts":[["ด","c"],["ม","f"]]},"ลม":{"st":"wind","parts":[["ล","c"],["ม","f"]]},"นม":{"st":"milk","parts":[["น","c"],["ม","f"]]},"ตาม":{"st":"follow","parts":[["ต","c"],["า","v"],["ม","f"]]},"ยาย":{"st":"grandma","parts":[["ย","c"],["า","v"],["ย","f"]]},"สาย":{"st":"string","parts":[["ส","c"],["า","v"],["ย","f"]]},"ลอย":{"st":"float","parts":[["ล","c"],["อ","v"],["ย","f"]]},"ควาย":{"st":"buffalo","parts":[["ค","c"],["ว","c"],["า","v"],["ย","f"]]},"ดาว":{"st":"star","parts":[["ด","c"],["า","v"],["ว","f"]]},"ขาว":{"st":"white","parts":[["ข","c"],["า","v"],["ว","f"]]},"ยาว":{"st":"long","parts":[["ย","c"],["า","v"],["ว","f"]]},"แมว":{"st":"cat","parts":[["แ","v"],["ม","c"],["ว","f"]]},"แถว":{"st":"queue","parts":[["แ","v"],["ถ","c"],["ว","f"]]},"หิว":{"st":"hungry","parts":[["ห","c"],["ิ","v"],["ว","f"]]},"เอว":{"st":"waist","parts":[["เ","v"],["อ","c"],["ว","f"]]},"ปาก":{"st":"mouth","parts":[["ป","c"],["า","v"],["ก","f"]]},"มาก":{"st":"many","parts":[["ม","c"],["า","v"],["ก","f"]]},"ลูก":{"st":"ball","parts":[["ล","c"],["ู","v"],["ก","f"]]},"ผูก":{"st":"tie","parts":[["ผ","c"],["ู","v"],["ก","f"]]},"นก":{"st":"bird","parts":[["น","c"],["ก","f"]]},"กบ":{"st":"frog","parts":[["ก","c"],["บ","f"]]},"มีด":{"st":"knife","parts":[["ม","c"],["ี","v"],["ด","f"]]},"พูด":{"st":"talk","parts":[["พ","c"],["ู","v"],["ด","f"]]},"ปิด":{"st":"close","parts":[["ป","c"],["ิ","v"],["ด","f"]]},"แปด":{"st":"eight","parts":[["แ","v"],["ป","c"],["ด","f"]]},"ดาบ":{"st":"sword","parts":[["ด","c"],["า","v"],["บ","f"]]},"อาบ":{"st":"bath","parts":[["อ","c"],["า","v"],["บ","f"]]},"ชอบ":{"st":"like","parts":[["ช","c"],["อ","v"],["บ","f"]]},"ตอบ":{"st":"answer","parts":[["ต","c"],["อ","v"],["บ","f"]]},"รูป":{"st":"picture","parts":[["ร","c"],["ู","v"],["ป","f"]]},"ปลา":{"st":"fish","parts":[["ป","c"],["ล","c"],["า","v"]]},"เป็ด":{"st":"duck","parts":[["เ","v"],["ป","c"],["็","v"],["ด","f"]]},"ช้าง":{"st":"elephant","parts":[["ช","c"],["้","t"],["า","v"],["ง","f"]]},"ผึ้ง":{"st":"bee","parts":[["ผ","c"],["ึ","v"],["้","t"],["ง","f"]]},"มด":{"st":"ant","parts":[["ม","c"],["ด","f"]]},"หนู":{"st":"mouse","parts":[["ห","c"],["น","c"],["ู","v"]]},"พี่":{"st":"sibling","parts":[["พ","c"],["ี","v"],["่","t"]]},"น้อง":{"st":"baby","parts":[["น","c"],["้","t"],["อ","v"],["ง","f"]]},"ครู":{"st":"teacher","parts":[["ค","c"],["ร","c"],["ู","v"]]},"เพื่อน":{"st":"friends","parts":[["เ","v"],["พ","c"],["ื","v"],["่","t"],["อ","v"],["น","f"]]},"เด็ก":{"st":"child","parts":[["เ","v"],["ด","c"],["็","v"],["ก","f"]]},"ปู่":{"st":"grandpa","parts":[["ป","c"],["ู","v"],["่","t"]]},"ฟัน":{"st":"tooth","parts":[["ฟ","c"],["ั","v"],["น","f"]]},"ผม":{"st":"hair","parts":[["ผ","c"],["ม","f"]]},"แขน":{"st":"arm","parts":[["แ","v"],["ข","c"],["น","f"]]},"เท้า":{"st":"foot","parts":[["เ","v"],["ท","c"],["้","t"],["า","v"]]},"ผัก":{"st":"vegetable","parts":[["ผ","c"],["ั","v"],["ก","f"]]},"กล้วย":{"st":"banana","parts":[["ก","c"],["ล","c"],["้","t"],["ว","f"],["ย","f"]]},"ส้ม":{"st":"orange","parts":[["ส","c"],["้","t"],["ม","f"]]},"แตงโม":{"st":"watermelon","parts":[["แ","v"],["ต","c"],["ง","f"],["โ","x"],["ม","f"]]},"มะม่วง":{"st":"mango","parts":[["ม","c"],["ะ","v"],["ม","f"],["่","t"],["ว","f"],["ง","f"]]},"โต๊ะ":{"st":"desk","parts":[["โ","v"],["ต","c"],["๊","t"],["ะ","v"]]},"เก้าอี้":{"st":"chair","parts":[["เ","v"],["ก","c"],["้","t"],["า","v"],["อ","f"],["ี","v"],["้","t"]]},"ดินสอ":{"st":"pencil","parts":[["ด","c"],["ิ","v"],["น","f"],["ส","f"],["อ","f"]]},"หนังสือ":{"st":"book","parts":[["ห","c"],["น","c"],["ั","v"],["ง","f"],["ส","f"],["ื","v"],["อ","f"]]},"กระเป๋า":{"st":"schoolbag","parts":[["ก","c"],["ร","c"],["ะ","v"],["เ","x"],["ป","f"],["๋","t"],["า","v"]]},"ธง":{"st":"flag","parts":[["ธ","c"],["ง","f"]]},"ประตู":{"st":"door","parts":[["ป","c"],["ร","c"],["ะ","v"],["ต","f"],["ู","v"]]},"บ้าน":{"st":"house","parts":[["บ","c"],["้","t"],["า","v"],["น","f"]]},"โรงเรียน":{"st":"school","parts":[["โ","v"],["ร","c"],["ง","f"],["เ","x"],["ร","f"],["ี","v"],["ย","f"],["น","f"]]},"วัด":{"st":"temple","parts":[["ว","c"],["ั","v"],["ด","f"]]},"สวน":{"st":"garden","parts":[["ส","c"],["ว","f"],["น","f"]]},"ฟ้า":{"st":"sky","parts":[["ฟ","c"],["้","t"],["า","v"]]},"ฝน":{"st":"rain","parts":[["ฝ","c"],["น","f"]]},"ต้นไม้":{"st":"tree","parts":[["ต","c"],["้","t"],["น","f"],["ไ","x"],["ม","f"],["้","t"]]},"ดอกไม้":{"st":"flower","parts":[["ด","c"],["อ","v"],["ก","f"],["ไ","x"],["ม","f"],["้","t"]]},"ทะเล":{"st":"sea","parts":[["ท","c"],["ะ","v"],["เ","x"],["ล","f"]]},"ภูเขา":{"st":"mountain","parts":[["ภ","c"],["ู","v"],["เ","x"],["ข","f"],["า","v"]]},"วิ่ง":{"st":"run","parts":[["ว","c"],["ิ","v"],["่","t"],["ง","f"]]},"เดิน":{"st":"walk","parts":[["เ","v"],["ด","c"],["ิ","v"],["น","f"]]},"อ่าน":{"st":"read","parts":[["อ","c"],["่","t"],["า","v"],["น","f"]]},"เขียน":{"st":"write","parts":[["เ","v"],["ข","c"],["ี","v"],["ย","v"],["น","f"]]},"เล่น":{"st":"play","parts":[["เ","v"],["ล","c"],["่","t"],["น","f"]]},"ร้องเพลง":{"st":"sing","parts":[["ร","c"],["้","t"],["อ","v"],["ง","f"],["เ","x"],["พ","f"],["ล","f"],["ง","f"]]},"นั่ง":{"st":"sit","parts":[["น","c"],["ั","v"],["่","t"],["ง","f"]]},"ดื่ม":{"st":"drink","parts":[["ด","c"],["ื","v"],["่","t"],["ม","f"]]},"หมอ":{"st":"doctor","parts":[["ห","c"],["ม","c"],["อ","v"]]},"รถ":{"st":"car","parts":[["ร","c"],["ถ","f"]]},"ช้อน":{"st":"spoon","parts":[["ช","c"],["้","t"],["อ","v"],["น","f"]]},"ถ้วย":{"st":"cup","parts":[["ถ","c"],["้","t"],["ว","f"],["ย","f"]]},"ตำรวจ":{"st":"police","parts":[["ต","c"],["ำ","v"],["ร","f"],["ว","f"],["จ","f"]]},"ชาม":{"st":"bowl","parts":[["ช","c"],["า","v"],["ม","f"]]},"กระต่าย":{"st":"rabbit","parts":[["ก","c"],["ร","c"],["ะ","v"],["ต","f"],["่","t"],["า","v"],["ย","f"]]},"พระ":{"st":"monk","parts":[["พ","c"],["ร","c"],["ะ","v"]]},"หม้อ":{"st":"pot","parts":[["ห","c"],["ม","c"],["้","t"],["อ","v"]]},"หมอน":{"st":"pillow","parts":[["ห","c"],["ม","c"],["อ","v"],["น","f"]]},"ผ้าห่ม":{"st":"blanket","parts":[["ผ","c"],["้","t"],["า","v"],["ห","f"],["่","t"],["ม","f"]]},"มะพร้าว":{"st":"coconut","parts":[["ม","c"],["ะ","v"],["พ","f"],["ร","f"],["้","t"],["า","v"],["ว","f"]]},"มะละกอ":{"st":"papaya","parts":[["ม","c"],["ะ","v"],["ล","f"],["ะ","v"],["ก","f"],["อ","f"]]},"ตู้":{"st":"cabinet","parts":[["ต","c"],["ู","v"],["้","t"]]},"แปรง":{"st":"toothbrush","parts":[["แ","v"],["ป","c"],["ร","c"],["ง","f"]]},"ชมพู่":{"st":"roseapple","parts":[["ช","c"],["ม","f"],["พ","f"],["ู","v"],["่","t"]]},"นักเรียน":{"st":"student","parts":[["น","c"],["ั","v"],["ก","f"],["เ","x"],["ร","f"],["ี","v"],["ย","f"],["น","f"]]},"ของเล่น":{"st":"toys","parts":[["ข","c"],["อ","v"],["ง","f"],["เ","x"],["ล","f"],["่","t"],["น","f"]]},"ลำไย":{"st":"longan","parts":[["ล","c"],["ำ","v"],["ไ","x"],["ย","f"]]},"ส้มโอ":{"st":"pomelo","parts":[["ส","c"],["้","t"],["ม","f"],["โ","x"],["อ","f"]]},"เตียง":{"st":"bed","parts":[["เ","v"],["ต","c"],["ี","v"],["ย","v"],["ง","f"]]},"มุ้ง":{"st":"mosquitonet","parts":[["ม","c"],["ุ","v"],["้","t"],["ง","f"]]},"พริก":{"st":"chili","parts":[["พ","c"],["ร","c"],["ิ","v"],["ก","f"]]},"มะเขือ":{"st":"eggplant","parts":[["ม","c"],["ะ","v"],["เ","x"],["ข","f"],["ื","v"],["อ","f"]]},"ตู้เย็น":{"st":"fridge","parts":[["ต","c"],["ู","v"],["้","t"],["เ","x"],["ย","f"],["็","v"],["น","f"]]},"กุหลาบ":{"st":"rose","parts":[["ก","c"],["ุ","v"],["ห","f"],["ล","f"],["า","v"],["บ","f"]]},"หญ้า":{"st":"grass","parts":[["ห","c"],["ญ","f"],["้","t"],["า","v"]]},"รถไฟ":{"st":"train","parts":[["ร","c"],["ถ","f"],["ไ","x"],["ฟ","f"]]},"ครัว":{"st":"kitchen","parts":[["ค","c"],["ร","c"],["ั","v"],["ว","v"]]},"นกแก้ว":{"st":"parrot","parts":[["น","c"],["ก","f"],["แ","x"],["ก","f"],["้","t"],["ว","f"]]},"หมี":{"st":"bear","parts":[["ห","c"],["ม","c"],["ี","v"]]},"ร่ม":{"st":"umbrella","parts":[["ร","c"],["่","t"],["ม","f"]]},"คิ้ว":{"st":"eyebrow","parts":[["ค","c"],["ิ","v"],["้","t"],["ว","f"]]},"สิงโต":{"st":"lion","parts":[["ส","c"],["ิ","v"],["ง","f"],["โ","x"],["ต","f"]]},"กวาง":{"st":"deer","parts":[["ก","c"],["ว","c"],["า","v"],["ง","f"]]},"มะขาม":{"st":"tamarind","parts":[["ม","c"],["ะ","v"],["ข","f"],["า","v"],["ม","f"]]},"ชาวนา":{"st":"farmer","parts":[["ช","c"],["า","v"],["ว","f"],["น","f"],["า","v"]]},"หมวก":{"st":"hat","parts":[["ห","c"],["ม","c"],["ว","f"],["ก","f"]]},"นิ้ว":{"st":"finger","parts":[["น","c"],["ิ","v"],["้","t"],["ว","f"]]},"ผักชี":{"st":"coriander","parts":[["ผ","c"],["ั","v"],["ก","f"],["ช","f"],["ี","v"]]},"มะลิ":{"st":"jasmine","parts":[["ม","c"],["ะ","v"],["ล","f"],["ิ","v"]]},"กุ้ง":{"st":"shrimp","parts":[["ก","c"],["ุ","v"],["้","t"],["ง","f"]]},"คอ":{"st":"neck","parts":[["ค","c"],["อ","v"]]},"หัวเข่า":{"st":"knee","parts":[["ห","c"],["ั","v"],["ว","v"],["เ","x"],["ข","f"],["่","t"],["า","v"]]},"ถั่ว":{"st":"beans","parts":[["ถ","c"],["ั","v"],["่","t"],["ว","f"]]},"ล้าง":{"st":"wash","parts":[["ล","c"],["้","t"],["า","v"],["ง","f"]]},"ซื้อ":{"st":"buy","parts":[["ซ","c"],["ื","v"],["้","t"],["อ","v"]]},"จับ":{"st":"catch","parts":[["จ","c"],["ั","v"],["บ","f"]]},"ปลูก":{"st":"plant","parts":[["ป","c"],["ล","c"],["ู","v"],["ก","f"]]},"ไหว้":{"st":"wai","parts":[["ไ","v"],["ห","c"],["ว","c"],["้","t"]]},"ร้องไห้":{"st":"cry","parts":[["ร","c"],["้","t"],["อ","v"],["ง","f"],["ไ","x"],["ห","f"],["้","t"]]},"กระโดด":{"st":"jump","parts":[["ก","c"],["ร","c"],["ะ","v"],["โ","x"],["ด","f"],["ด","f"]]},"กวาด":{"st":"sweep","parts":[["ก","c"],["ว","c"],["า","v"],["ด","f"]]},"หยิบ":{"st":"pick","parts":[["ห","c"],["ย","c"],["ิ","v"],["บ","f"]]},"ตัด":{"st":"cut","parts":[["ต","c"],["ั","v"],["ด","f"]]},"เจอ":{"st":"meet","parts":[["เ","v"],["จ","c"],["อ","v"]]},"ไข่เจียว":{"st":"omelet","parts":[["ไ","v"],["ข","c"],["่","t"],["เ","x"],["จ","f"],["ี","v"],["ย","f"],["ว","f"]]},"ก๋วยเตี๋ยว":{"st":"noodles","parts":[["ก","c"],["๋","t"],["ว","f"],["ย","f"],["เ","x"],["ต","f"],["ี","v"],["๋","t"],["ย","f"],["ว","f"]]},"ที่นอน":{"st":"mattress","parts":[["ท","c"],["ี","v"],["่","t"],["น","f"],["อ","f"],["น","f"]]},"ตะกร้า":{"st":"basket","parts":[["ต","c"],["ะ","v"],["ก","f"],["ร","f"],["้","t"],["า","v"]]},"ใหญ่":{"st":"big","parts":[["ใ","v"],["ห","c"],["ญ","f"],["่","t"]]},"เล็ก":{"st":"small","parts":[["เ","v"],["ล","c"],["็","v"],["ก","f"]]},"สูง":{"st":"tall","parts":[["ส","c"],["ู","v"],["ง","f"]]},"ร้อน":{"st":"hot","parts":[["ร","c"],["้","t"],["อ","v"],["น","f"]]},"เย็น":{"st":"cold","parts":[["เ","v"],["ย","c"],["็","v"],["น","f"]]},"แดง":{"st":"red","parts":[["แ","v"],["ด","c"],["ง","f"]]},"เขียว":{"st":"green","parts":[["เ","v"],["ข","c"],["ี","v"],["ย","v"],["ว","f"]]},"เหลือง":{"st":"yellow","parts":[["เ","v"],["ห","c"],["ล","c"],["ื","v"],["อ","v"],["ง","f"]]}},"kaka":["ตา","กา","ขา","นา","ยา","ชา","ปู","งู","หู","ผี","ปี","สี","มือ","เสือ","เรือ","โบ","แพ","ลา","เตา","เสา","เขา","ไฟ","ใบ","ดำ","วัว","หัว","บัว","แพะ","แกะ","เกาะ"],"easy":["เท","ไก่","ไข่","แม่","พ่อ","ม้า","ป่า","ป้า","น้า","ผ้า","ห้า","น้ำ","หมู","หมา","ข่า","ค่า","ขี่","ลิง","ยุง","ถุง","ลุง","ทาง","หาง","ยาง","จาน","กิน","ดิน","หิน","บิน","ยืน","นอน","พาน","ดม","ลม","นม","ตาม","ยาย","สาย","ลอย","ดาว","ขาว","ยาว","แมว","แถว","หิว","เอว","ปาก","มาก","ลูก","ผูก","นก","กบ","มีด","พูด","ปิด","แปด","ดาบ","อาบ","ชอบ","ตอบ","รูป","ปลา","มด","หนู","พี่","ครู","ปู่","ฟัน","ผม","แขน","ผัก","ส้ม","ธง","วัด","สวน","ฟ้า","ฝน","หมอ","รถ","ชาม","พระ","ตู้","หมี","ร่ม","คอ","จับ","ตัด","เจอ","สูง","แดง"],"hard":["เงาะ","เสื่อ","เสื้อ","เก้า","เต่า","ข้าว","เก่า","กางเกง","ควาย","เป็ด","ช้าง","ผึ้ง","น้อง","เพื่อน","เด็ก","เท้า","กล้วย","แตงโม","มะม่วง","โต๊ะ","เก้าอี้","ดินสอ","หนังสือ","กระเป๋า","ประตู","บ้าน","โรงเรียน","ต้นไม้","ดอกไม้","ทะเล","ภูเขา","วิ่ง","เดิน","อ่าน","เขียน","เล่น","ร้องเพลง","นั่ง","ดื่ม","ช้อน","ถ้วย","ตำรวจ","กระต่าย","หม้อ","หมอน","ผ้าห่ม","มะพร้าว","มะละกอ","แปรง","ชมพู่","นักเรียน","ของเล่น","ลำไย","ส้มโอ","เตียง","มุ้ง","พริก","มะเขือ","ตู้เย็น","กุหลาบ","หญ้า","รถไฟ","ครัว","นกแก้ว","คิ้ว","สิงโต","กวาง","มะขาม","ชาวนา","หมวก","นิ้ว","ผักชี","มะลิ","กุ้ง","หัวเข่า","ถั่ว","ล้าง","ซื้อ","ปลูก","ไหว้","ร้องไห้","กระโดด","กวาด","หยิบ","ไข่เจียว","ก๋วยเตี๋ยว","ที่นอน","ตะกร้า","ใหญ่","เล็ก","ร้อน","เย็น","เขียว","เหลือง"],"sents":{"s01":{"w":["ตา","มา"],"sc":"sc_ta-ma"},"n01":{"w":["เสือ","ดุ"],"sc":"sc_kh-n01"},"n02":{"w":["หมู","ดำ"],"sc":"sc_kh-n02"},"s11":{"w":["ตา","มา","หา"],"sc":"sc_ta-ma-ha"},"n03":{"w":["ปู","ไป","นา"],"sc":"sc_kh-n03"},"n04":{"w":["ตา","ดู","ปู"],"sc":"sc_kh-n04"},"n05":{"w":["หมา","ดู","งู"],"sc":"sc_kh-n05"},"n06":{"w":["กา","เกาะ","เสา"],"sc":"sc_kh-n06"},"n07":{"w":["แพะ","ดู","แกะ"],"sc":"sc_kh-n07"},"n08":{"w":["ป้า","มี","ไก่"],"sc":"sc_kh-n08"},"n09":{"w":["พ่อ","ขี่","ม้า"],"sc":"sc_kh-n09"},"n10":{"w":["แม่","เท","ชา"],"sc":"sc_kh-n10"},"n11":{"w":["ปู่","มี","เรือ"],"sc":"sc_kh-n11"},"n12":{"w":["แม่","ให้","ยา"],"sc":"sc_kh-n12"},"s21":{"w":["ตา","มา","หา","กา"],"sc":"sc_ta-ma-ha-ka"},"s26":{"w":["เขา","มี","หมา","ดำ"],"sc":"sc_khao-mi-ma"},"n13":{"w":["วัว","มา","หา","ตา"],"sc":"sc_kh-n13"},"n14":{"w":["ปลา","อยู่","ใต้","บัว"],"sc":"sc_kh-n14"},"s02":{"w":["กา","บิน"],"sc":"sc_ka-bin"},"s03":{"w":["ปู","เดิน"],"sc":"sc_pu-doen"},"s04":{"w":["แม่","นอน"],"sc":"sc_mae-non"},"s05":{"w":["พ่อ","อ่าน"],"sc":"sc_po-an"},"s06":{"w":["หมา","วิ่ง"],"sc":"sc_ma-wing"},"s07":{"w":["แมว","นอน"],"sc":"sc_maew-non"},"s31":{"w":["หมู","อ้วน"],"sc":"sc_mu-uan"},"s13":{"w":["ฉัน","มี","ปู"],"sc":"sc_chan-mi-pu"},"s15":{"w":["พี่","ดู","ดาว"],"sc":"sc_phi-du-dao"},"s09":{"w":["ไก่","กิน","ข้าว"],"sc":"sc_kai-kin"},"s12":{"w":["แม่","กิน","ข้าว"],"sc":"sc_mae-kin"},"s49":{"w":["แมว","กิน","ปลา"],"sc":"sc_maew-kin-pla"},"s41":{"w":["แม่","ซื้อ","ส้ม"],"sc":"sc_mae-sue-som"},"s34":{"w":["ช้าง","ตัว","ใหญ่"],"sc":"sc_chang-yai"},"s16":{"w":["น้อง","ดื่ม","นม"],"sc":"sc_nong-duem"},"s23":{"w":["พ่อ","พา","ฉัน","ไป"],"sc":"sc_po-pa-chan"},"s48":{"w":["ดาว","อยู่","บน","ฟ้า"],"sc":"sc_dao-bon-fa"},"s36":{"w":["ครู","ยืน","หน้า","ห้อง"],"sc":"sc_khru-yuen"},"s52":{"w":["ฉัน","มี","เพื่อน","ดี"],"sc":"sc_chan-mi-phuean"},"s53":{"w":["พี่","สูง","กว่า","น้อง"],"sc":"sc_phi-sung"},"s54":{"w":["ไก่","ขัน","ตอน","เช้า"],"sc":"sc_kai-khan"},"s08":{"w":["ฝน","ตก"],"sc":"sc_fon-tok"},"s33":{"w":["เป็ด","ว่ายน้ำ"],"sc":"sc_ped-wai"},"s20":{"w":["เรา","รัก","แม่"],"sc":"sc_rao-rak-mae"},"s57":{"w":["เรา","รัก","ครู"],"sc":"sc_rao-rak-khru"},"s51":{"w":["หนู","ตัว","เล็ก"],"sc":"sc_nu-lek"},"s14":{"w":["เธอ","ชอบ","นม"],"sc":"sc_thoe-chob-nom"},"s17":{"w":["ปู่","ปลูก","ผัก"],"sc":"sc_pu-pluk"},"s44":{"w":["น้อง","อาบ","น้ำ"],"sc":"sc_nong-ab-nam"},"s42":{"w":["พ่อ","ขับ","รถ"],"sc":"sc_po-khap-rot"},"s47":{"w":["เธอ","ชอบ","สี","แดง"],"sc":"sc_thoe-si-daeng"},"s30":{"w":["ฉัน","ชอบ","ดู","ดาว"],"sc":"sc_chan-du-dao"},"s25":{"w":["ฉัน","เห็น","นก","บิน"],"sc":"sc_chan-hen-nok"},"s28":{"w":["น้อง","เล่น","กับ","แมว"],"sc":"sc_nong-len-maew"},"s55":{"w":["ฝน","ตก","ฉัน","กาง","ร่ม"],"sc":"sc_fon-tok-rom"},"s58":{"w":["ฉัน","ชอบ","กิน","กล้วย"],"sc":"sc_chan-kin-kluai"},"L01":{"w":["พ่อ","ขับ","รถ","พา","ฉัน","ไป","โรงเรียน"],"sc":"sc_kh-L01"},"L02":{"w":["แม่","ไป","ตลาด","ซื้อ","ส้ม","กับ","กล้วย"],"sc":"sc_kh-L02"},"L03":{"w":["ยาย","นั่ง","อ่าน","หนังสือ","บน","เก้าอี้"],"sc":"sc_kh-L03"},"L04":{"w":["น้อง","เล่น","ลูกบอล","กับ","หมา","ใน","สวน"],"sc":"sc_kh-L04"},"L05":{"w":["ปู่","กับ","ยาย","ปลูก","ผัก","ใน","สวน"],"sc":"sc_kh-L05"},"L06":{"w":["นก","สี","เหลือง","บิน","ไป","เกาะ","ต้นไม้"],"sc":"sc_kh-L06"},"L07":{"w":["ลิง","ตัว","เล็ก","ปีน","ต้นไม้","ไป","กิน","กล้วย"],"sc":"sc_kh-L07"},"L08":{"w":["น้อง","อาบ","น้ำ","ใน","อ่าง","กับ","เป็ด"],"sc":"sc_kh-L08"},"L09":{"w":["ฝน","ตก","ฉัน","กาง","ร่ม","สี","แดง"],"sc":"sc_kh-L09"},"L10":{"w":["ครู","ยืน","อ่าน","หนังสือ","หน้า","ห้อง"],"sc":"sc_kh-L10"},"L11":{"w":["แมว","สี","ขาว","นอน","บน","ที่นอน"],"sc":"sc_kh-L11"},"L12":{"w":["ช้าง","ตัว","ใหญ่","เดิน","ไป","ดื่ม","น้ำ"],"sc":"sc_kh-L12"},"L13":{"w":["เรา","กิน","ข้าว","กับ","ไข่เจียว","ตอน","เช้า"],"sc":"sc_kh-L13"},"L14":{"w":["พี่","หยิบ","ดินสอ","มา","เขียน","หนังสือ"],"sc":"sc_kh-L14"},"L15":{"w":["ตำรวจ","ยืน","อยู่","บน","ถนน","หน้า","โรงเรียน"],"sc":"sc_kh-L15"},"L16":{"w":["แม่","พา","น้อง","ไป","หา","หมอ"],"sc":"sc_kh-L16"},"L17":{"w":["ผึ้ง","บิน","ไป","หา","ดอกไม้","ใน","สวน"],"sc":"sc_kh-L17"},"L18":{"w":["เด็ก","นักเรียน","ไหว้","ครู","ตอน","เช้า"],"sc":"sc_kh-L18"},"t1_1":{"w":["ตา","ไป","นา"],"sc":"st_t1_1","au":"st_t1_1"},"t1_2":{"w":["ตา","ดู","ปู"],"sc":"st_t1_2","au":"st_t1_2"},"t1_3":{"w":["ปู","ดู","ตา"],"sc":"st_t1_3","au":"st_t1_3"},"t1_4":{"w":["ตา","พา","ปู","มา"],"sc":"st_t1_4","au":"st_t1_4"},"t2_1":{"w":["เขา","มี","หมา","ดำ"],"sc":"st_t2_1","au":"st_t2_1"},"t2_2":{"w":["หมา","ดำ","ไป","นา"],"sc":"st_t2_2","au":"st_t2_2"},"t2_3":{"w":["หมา","ดู","งู"],"sc":"st_t2_3","au":"st_t2_3"},"t2_4":{"w":["หมา","ดำ","มา","หา","ตา"],"sc":"st_t2_4","au":"st_t2_4"},"t3_1":{"w":["แม่","เท","ชา"],"sc":"st_t3_1","au":"st_t3_1"},"t3_2":{"w":["ป้า","มา","หา","แม่"],"sc":"st_t3_2","au":"st_t3_2"},"t3_3":{"w":["แม่","ให้","ชา","ป้า"],"sc":"st_t3_3","au":"st_t3_3"},"t3_4":{"w":["ป้า","ให้","ไก่","แม่"],"sc":"st_t3_4","au":"st_t3_4"},"t4_1":{"w":["แมว","นอน"],"sc":"st_t4_1","au":"st_t4_1"},"t4_2":{"w":["แมว","ตื่น","นอน"],"sc":"st_t4_2","au":"st_t4_2"},"t4_3":{"w":["แมว","เห็น","ปลา"],"sc":"st_t4_3","au":"st_t4_3"},"t4_4":{"w":["แมว","กิน","ปลา"],"sc":"st_t4_4","au":"st_t4_4"},"t5_1":{"w":["ฝน","ตก"],"sc":"st_t5_1","au":"st_t5_1"},"t5_2":{"w":["ฉัน","กาง","ร่ม"],"sc":"st_t5_2","au":"st_t5_2"},"t5_3":{"w":["ฉัน","เดิน","ไป","โรงเรียน"],"sc":"st_t5_3","au":"st_t5_3"},"t5_4":{"w":["ฉัน","เห็น","ครู"],"sc":"st_t5_4","au":"st_t5_4"},"t6_1":{"w":["ไก่","ขัน","ตอน","เช้า"],"sc":"st_t6_1","au":"st_t6_1"},"t6_2":{"w":["แม่","หุง","ข้าว"],"sc":"st_t6_2","au":"st_t6_2"},"t6_3":{"w":["ไก่","กิน","ข้าว"],"sc":"st_t6_3","au":"st_t6_3"},"t6_4":{"w":["เรา","กิน","ข้าว","ด้วยกัน"],"sc":"st_t6_4","au":"st_t6_4"},"t7_1":{"w":["ตอน","เช้า","แม่","พา","ฉัน","ไป","ตลาด"],"sc":"st_t7_1","au":"st_t7_1"},"t7_2":{"w":["แม่","ซื้อ","ปลา","กับ","ผัก"],"sc":"st_t7_2","au":"st_t7_2"},"t7_3":{"w":["ฉัน","หยิบ","ส้ม","มา","ให้","แม่"],"sc":"st_t7_3","au":"st_t7_3"},"t7_4":{"w":["เรา","กิน","ข้าว","กับ","ปลา","ด้วยกัน"],"sc":"st_t7_4","au":"st_t7_4"},"t8_1":{"w":["ลิง","ตัว","เล็ก","หิว","มาก"],"sc":"st_t8_1","au":"st_t8_1"},"t8_2":{"w":["ลิง","เห็น","กล้วย","บน","ต้นไม้","ใหญ่"],"sc":"st_t8_2","au":"st_t8_2"},"t8_3":{"w":["ลิง","ปีน","ต้นไม้","ไป","หยิบ","กล้วย"],"sc":"st_t8_3","au":"st_t8_3"},"t8_4":{"w":["ลิง","นั่ง","กิน","กล้วย","บน","ต้นไม้"],"sc":"st_t8_4","au":"st_t8_4"},"t9_1":{"w":["ลูก","เป็ด","ตัว","เล็ก","เดิน","หา","แม่"],"sc":"st_t9_1","au":"st_t9_1"},"t9_2":{"w":["ลูก","เป็ด","เจอ","ไก่","ใน","สวน"],"sc":"st_t9_2","au":"st_t9_2"},"t9_3":{"w":["ไก่","พา","ลูก","เป็ด","ไป","หา","แม่"],"sc":"st_t9_3","au":"st_t9_3"},"t9_4":{"w":["ลูก","เป็ด","ว่ายน้ำ","กับ","แม่","เป็ด"],"sc":"st_t9_4","au":"st_t9_4"}},"s0":["s01","n01","n02","s11","n03","n04","n05","n06","n07","n08","n09","n10","n11","n12","s21","s26","n13","n14"],"sF":["s02","s03","s04","s05","s06","s07","s31","s13","s15","s09","s12","s49","s41","s34","s16","s23","s48","s36","s52","s53","s54","s08","s33","s20","s57","s51","s14","s17","s44","s42","s47","s30","s25","s28","s55","s58"],"sL":["L01","L02","L03","L04","L05","L06","L07","L08","L09","L10","L11","L12","L13","L14","L15","L16","L17","L18"],"stories":[{"id":"t1","g":2,"title":"ตา กับ ปู","pages":["ตา ไป นา","ตา ดู ปู","ปู ดู ตา","ตา พา ปู มา"]},{"id":"t2","g":2,"title":"หมา ดำ","pages":["เขา มี หมา ดำ","หมา ดำ ไป นา","หมา ดู งู","หมา ดำ มา หา ตา"]},{"id":"t3","g":2,"title":"ป้า มา หา แม่","pages":["แม่ เท ชา","ป้า มา หา แม่","แม่ ให้ ชา ป้า","ป้า ให้ ไก่ แม่"]},{"id":"t4","g":3,"title":"แมว กับ ปลา","pages":["แมว นอน","แมว ตื่น นอน","แมว เห็น ปลา","แมว กิน ปลา"]},{"id":"t5","g":3,"title":"ฝน ตก","pages":["ฝน ตก","ฉัน กาง ร่ม","ฉัน เดิน ไป โรงเรียน","ฉัน เห็น ครู"]},{"id":"t6","g":3,"title":"ตอน เช้า","pages":["ไก่ ขัน ตอน เช้า","แม่ หุง ข้าว","ไก่ กิน ข้าว","เรา กิน ข้าว ด้วยกัน"]},{"id":"t7","g":3,"title":"ไป ตลาด กับ แม่","pages":["ตอน เช้า แม่ พา ฉัน ไป ตลาด","แม่ ซื้อ ปลา กับ ผัก","ฉัน หยิบ ส้ม มา ให้ แม่","เรา กิน ข้าว กับ ปลา ด้วยกัน"],"long":1},{"id":"t8","g":3,"title":"ลิง หิว","pages":["ลิง ตัว เล็ก หิว มาก","ลิง เห็น กล้วย บน ต้นไม้ ใหญ่","ลิง ปีน ต้นไม้ ไป หยิบ กล้วย","ลิง นั่ง กิน กล้วย บน ต้นไม้"],"long":1},{"id":"t9","g":3,"title":"ลูก เป็ด หา แม่","pages":["ลูก เป็ด ตัว เล็ก เดิน หา แม่","ลูก เป็ด เจอ ไก่ ใน สวน","ไก่ พา ลูก เป็ด ไป หา แม่","ลูก เป็ด ว่ายน้ำ กับ แม่ เป็ด"],"long":1}]},"eng2":{"cats":[["สัตว์",[{"w":"bee","pic":"bee","au":"bee"},{"w":"bird","pic":"bird","au":"bird"},{"w":"chicken","pic":"chicken","au":"chicken"},{"w":"cow","pic":"cow","au":"cow"},{"w":"duck","pic":"duck","au":"duck"},{"w":"elephant","pic":"elephant","au":"elephant"},{"w":"fish","pic":"fish","au":"fish"},{"w":"frog","pic":"frog","au":"frog"},{"w":"goat","pic":"goat","au":"goat"},{"w":"horse","pic":"horse","au":"horse"},{"w":"lion","pic":"lion","au":"lion"},{"w":"monkey","pic":"monkey","au":"monkey"},{"w":"mouse","pic":"mouse","au":"mouse"},{"w":"pig","pic":"pig","au":"pig"},{"w":"rabbit","pic":"rabbit","au":"rabbit"},{"w":"sheep","pic":"sheep","au":"sheep"},{"w":"snake","pic":"snake","au":"snake"},{"w":"tiger","pic":"tiger","au":"tiger"},{"w":"zebra","pic":"zebra","au":"zebra"}]],["ผลไม้และอาหาร",[{"w":"apple","pic":"apple","au":"apple"},{"w":"banana","pic":"banana","au":"banana"},{"w":"grapes","pic":"grapes","au":"grapes"},{"w":"mango","pic":"mango","au":"mango"},{"w":"papaya","pic":"papaya","au":"papaya"},{"w":"watermelon","pic":"watermelon","au":"watermelon"},{"w":"coconut","pic":"coconut","au":"coconut"},{"w":"cake","pic":"cake","au":"cake"},{"w":"cookie","pic":"cookie","au":"cookie"},{"w":"bread","pic":"bread","au":"bread"},{"w":"rice","pic":"rice","au":"rice"},{"w":"egg","pic":"egg","au":"egg"},{"w":"milk","pic":"milk","au":"milk"},{"w":"juice","pic":"juice","au":"juice"},{"w":"water","pic":"water","au":"water"}]],["ร่างกาย",[{"w":"head","pic":"body_head","au":"head"},{"w":"hair","pic":"body_hair","au":"hair"},{"w":"nose","pic":"body_nose","au":"nose"},{"w":"eyes","pic":"eyes","au":"eyes"},{"w":"ears","pic":"ears","au":"ears"},{"w":"mouth","pic":"mouth","au":"mouth"},{"w":"teeth","pic":"teeth","au":"teeth"},{"w":"hands","pic":"hands","au":"hands"},{"w":"fingers","pic":"fingers","au":"fingers"},{"w":"arms","pic":"arms","au":"arms"},{"w":"legs","pic":"legs","au":"legs"},{"w":"feet","pic":"feet","au":"feet"}]],["ของใช้ในห้องเรียน",[{"w":"book","pic":"book","au":"book"},{"w":"pen","pic":"pen","au":"pen"},{"w":"pencil","pic":"pencil","au":"pencil"},{"w":"ruler","pic":"ruler","au":"ruler"},{"w":"eraser","pic":"eraser","au":"eraser"},{"w":"glue","pic":"glue","au":"glue"},{"w":"paper","pic":"paper","au":"paper"},{"w":"scissors","pic":"scissors","au":"scissors"},{"w":"desk","pic":"desk","au":"desk"},{"w":"chair","pic":"chair","au":"chair"},{"w":"crayon","pic":"crayons","au":"crayon"},{"w":"bag","pic":"schoolbag","au":"bag"}]],["ของเล่น",[{"w":"ball","pic":"ball","au":"ball"},{"w":"blocks","pic":"blocks","au":"blocks"},{"w":"doll","pic":"doll","au":"doll"},{"w":"kite","pic":"kite","au":"kite"},{"w":"car","pic":"car","au":"car"},{"w":"van","pic":"van","au":"van"},{"w":"teddy bear","pic":"teddy_bear","au":"teddy_bear"},{"w":"yo-yo","pic":"yoyo","au":"yo_yo"}]],["สี",[{"w":"red","pic":"red","au":"red"},{"w":"green","pic":"green","au":"green"},{"w":"yellow","pic":"yellow","au":"yellow"},{"w":"white","pic":"white","au":"white"},{"w":"blue","pic":"color_blue","au":"blue"},{"w":"brown","pic":"color_brown","au":"brown"},{"w":"gray","pic":"color_gray","au":"gray"},{"w":"orange","pic":"color_orange","au":"orange"},{"w":"pink","pic":"color_pink","au":"pink"},{"w":"purple","pic":"color_purple","au":"purple"},{"w":"black","pic":"black","au":"black"}]],["ครอบครัว",[{"w":"father","pic":"father","au":"father"},{"w":"mother","pic":"mother","au":"mother"},{"w":"brother","pic":"brother","au":"brother"},{"w":"sister","pic":"sister","au":"sister"},{"w":"baby","pic":"baby","au":"baby"},{"w":"family","pic":"family","au":"family"},{"w":"grandmother","pic":"grandma","au":"grandmother"},{"w":"grandfather","pic":"grandpa","au":"grandfather"}]],["ความรู้สึก",[{"w":"happy","pic":"happy","au":"happy"},{"w":"sad","pic":"sad","au":"sad"},{"w":"angry","pic":"angry","au":"angry"},{"w":"hungry","pic":"hungry","au":"hungry"},{"w":"sleepy","pic":"sleepy","au":"sleepy"},{"w":"tired","pic":"tired","au":"tired"}]],["ท่าทาง",[{"w":"run","pic":"run","au":"run"},{"w":"jump","pic":"jump","au":"jump"},{"w":"sing","pic":"sing","au":"sing"},{"w":"read","pic":"read","au":"read"},{"w":"write","pic":"write","au":"write"},{"w":"eat","pic":"eat","au":"eat"},{"w":"drink","pic":"drink","au":"drink"},{"w":"sleep","pic":"sleep","au":"sleep"},{"w":"walk","pic":"walk","au":"walk"},{"w":"sit","pic":"sit","au":"sit"},{"w":"stand","pic":"stand","au":"stand"},{"w":"wash","pic":"wash","au":"wash"},{"w":"swim","pic":"act_swim","au":"swim"},{"w":"dance","pic":"act_dance","au":"dance"},{"w":"clap","pic":"act_clap","au":"clap"}]],["รูปทรง",[{"w":"circle","pic":"shape_circle","au":"circle"},{"w":"square","pic":"shape_square","au":"square"},{"w":"triangle","pic":"shape_triangle","au":"triangle"},{"w":"rectangle","pic":"shape_rectangle","au":"rectangle"},{"w":"heart","pic":"shape_heart","au":"heart"},{"w":"star","pic":"star","au":"star"}]]],"sents":[["ทักทาย",[{"id":"hello","pic":"wave","t":"Hello."},{"id":"good_morning","pic":"morning","t":"Good morning."},{"id":"good_afternoon","pic":"afternoon","t":"Good afternoon."},{"id":"good_night","pic":"night","t":"Good night."},{"id":"goodbye","pic":"bye","t":"Goodbye."},{"id":"thank_you","pic":"thankyou","t":"Thank you."},{"id":"sorry","pic":"sorry","t":"Sorry."},{"id":"i_am_fine_thank_you","pic":"fine","t":"I am fine, thank you."},{"id":"nice_to_meet_you","pic":"friends","t":"Nice to meet you."}]],["แนะนำตัว",[{"id":"my_name_is_ann","pic":"ann","t":"My name is Ann."},{"id":"my_name_is_ben","pic":"ben","t":"My name is Ben."},{"id":"my_name_is_mei","pic":"mei","t":"My name is Mei."},{"id":"my_name_is_tom","pic":"tom","t":"My name is Tom."},{"id":"this_is_my_father","pic":"father","t":"This is my father."},{"id":"this_is_my_mother","pic":"mother","t":"This is my mother."},{"id":"i_love_my_family","pic":"family","t":"I love my family."}]],["ความรู้สึก",[{"id":"i_am_happy","pic":"happy","t":"I am happy."},{"id":"i_am_sad","pic":"sad","t":"I am sad."},{"id":"i_am_angry","pic":"angry","t":"I am angry."},{"id":"i_am_hungry","pic":"hungry","t":"I am hungry."},{"id":"i_am_sleepy","pic":"sleepy","t":"I am sleepy."},{"id":"i_am_tired","pic":"tired","t":"I am tired."}]],["ชอบ ไม่ชอบ",[{"id":"i_like_apples","pic":"apple","t":"I like apples."},{"id":"i_like_bananas","pic":"banana","t":"I like bananas."},{"id":"i_like_grapes","pic":"grapes","t":"I like grapes."},{"id":"i_like_mangoes","pic":"mango","t":"I like mangoes."},{"id":"i_like_cakes","pic":"cake","t":"I like cakes."},{"id":"i_like_cookies","pic":"cookie","t":"I like cookies."},{"id":"i_like_milk","pic":"milk","t":"I like milk."},{"id":"i_like_rice","pic":"rice","t":"I like rice."},{"id":"i_do_not_like_eggs","pic":"egg","t":"I do not like eggs."},{"id":"i_do_not_like_water","pic":"water","t":"I do not like water."},{"id":"i_do_not_like_bread","pic":"bread","t":"I do not like bread."},{"id":"i_do_not_like_juice","pic":"juice","t":"I do not like juice."}]],["นี่คืออะไร",[{"id":"this_is_a_ball","pic":"ball","t":"This is a ball."},{"id":"this_is_a_bird","pic":"bird","t":"This is a bird."},{"id":"this_is_a_car","pic":"car","t":"This is a car."},{"id":"this_is_a_doll","pic":"doll","t":"This is a doll."},{"id":"this_is_a_kite","pic":"kite","t":"This is a kite."},{"id":"this_is_a_rabbit","pic":"rabbit","t":"This is a rabbit."},{"id":"this_is_a_teddy_bear","pic":"teddy_bear","t":"This is a teddy bear."},{"id":"these_are_apples","pic":"apple","t":"These are apples."},{"id":"these_are_books","pic":"book","t":"These are books."},{"id":"these_are_eggs","pic":"egg","t":"These are eggs."},{"id":"these_are_fish","pic":"fish","t":"These are fish."}]],["สีและรูปทรง",[{"id":"it_is_red","pic":"red","t":"It is red."},{"id":"it_is_green","pic":"green","t":"It is green."},{"id":"it_is_yellow","pic":"yellow","t":"It is yellow."},{"id":"it_is_white","pic":"white","t":"It is white."},{"id":"it_is_blue","pic":"color_blue","t":"It is blue."},{"id":"it_is_pink","pic":"color_pink","t":"It is pink."},{"id":"it_is_purple","pic":"color_purple","t":"It is purple."},{"id":"it_is_a_circle","pic":"shape_circle","t":"It is a circle."},{"id":"it_is_a_star","pic":"star","t":"It is a star."},{"id":"it_is_a_pencil","pic":"pencil","t":"It is a pencil."}]],["ทำอะไรได้",[{"id":"i_can_run","pic":"run","t":"I can run."},{"id":"i_can_swim","pic":"act_swim","t":"I can swim."},{"id":"i_eat_rice","pic":"rice","t":"I eat rice."},{"id":"i_drink_milk","pic":"milk","t":"I drink milk."},{"id":"wash_your_hands","pic":"wash","t":"Wash your hands."},{"id":"sit_down","pic":"sit","t":"Sit down."},{"id":"stand_up","pic":"stand","t":"Stand up."},{"id":"open_your_book","pic":"act_open","t":"Open your book."},{"id":"close_your_book","pic":"act_close","t":"Close your book."},{"id":"clap_your_hands","pic":"act_clap","t":"Clap your hands."},{"id":"line_up","pic":"act_line_up","t":"Line up."}]],["ร่างกายของฉัน",[{"id":"touch_your_nose","pic":"body_nose","t":"Touch your nose."},{"id":"touch_your_head","pic":"body_head","t":"Touch your head."},{"id":"touch_your_hair","pic":"body_hair","t":"Touch your hair."},{"id":"touch_your_eyes","pic":"eyes","t":"Touch your eyes."},{"id":"touch_your_ears","pic":"ears","t":"Touch your ears."},{"id":"touch_your_mouth","pic":"mouth","t":"Touch your mouth."},{"id":"touch_your_hands","pic":"hands","t":"Touch your hands."},{"id":"touch_your_feet","pic":"feet","t":"Touch your feet."},{"id":"i_have_two_eyes","pic":"eyes","t":"I have two eyes."},{"id":"i_have_ten_fingers","pic":"fingers","t":"I have ten fingers."}]]],"color":[{"id":"it_is_red","pic":"red","t":"It is red."},{"id":"it_is_yellow","pic":"yellow","t":"It is yellow."},{"id":"it_is_blue","pic":"color_blue","t":"It is blue."},{"id":"it_is_green","pic":"green","t":"It is green."},{"id":"it_is_orange","pic":"color_orange","t":"It is orange."},{"id":"it_is_purple","pic":"color_purple","t":"It is purple."},{"id":"it_is_pink","pic":"color_pink","t":"It is pink."},{"id":"it_is_brown","pic":"color_brown","t":"It is brown."},{"id":"it_is_black","pic":"black","t":"It is black."},{"id":"it_is_white","pic":"white","t":"It is white."},{"id":"it_is_gray","pic":"color_gray","t":"It is gray."}],"colors":[["red","แดง","red"],["yellow","เหลือง","yellow"],["blue","น้ำเงิน","color_blue"],["green","เขียว","green"],["orange","ส้ม","color_orange"],["purple","ม่วง","color_purple"],["pink","ชมพู","color_pink"],["brown","น้ำตาล","color_brown"],["black","ดำ","black"],["white","ขาว","white"]],"objc":{"apple":"red","car":"red","umbrella":"red","schoolbag":"red","yoyo":"red","banana":"yellow","duck":"yellow","star":"yellow","sun":"yellow","pencil":"yellow","frog":"green","snake":"green","coconut":"green","orange":"orange","tiger":"orange","fish":"orange","juice":"orange","grapes":"purple","pig":"pink","shape_heart":"pink","monkey":"brown","horse":"brown","teddy_bear":"brown","chair":"brown","egg":"white","rabbit":"white","sheep":"white","milk":"white","bird":"blue","pen":"blue"},"mix":[["red","yellow","orange","k_mix_ro"],["blue","yellow","green","k_mix_bg"],["red","blue","purple","k_mix_rb"],["red","white","pink","k_mix_rw"]]},"book":{"st":["apple","banana","cake","cookie","ice_cream","watermelon","grapes","mango","orange","coconut","milk","juice","egg","bread","rice","papaya","bee","bird","chicken","cow","duck","elephant","fish","frog","goat","horse","lion","monkey","mouse","pig","rabbit","sheep","snake","tiger","zebra","ball","blocks","doll","kite","teddy_bear","yoyo","xylophone","car","van","umbrella","star","sun","book","crayons","schoolbag","hat","ann","ben","mei","tom","baby","shape_heart"],"bg":["playground","zoo","home","classroom"],"jig":["read/sc_chan-du-dao","read/sc_chan-hen-nok","read/sc_chan-kin-kluai","read/sc_chan-mi-phuean","read/sc_chan-mi-pu","read/sc_chang-yai","read/sc_dao-bon-fa","read/sc_fon-tok","read/sc_fon-tok-rom","read/sc_ka-bin","read/sc_kai-khan","read/sc_kai-kin","read/sc_kh-L01","read/sc_kh-L02","read/sc_kh-L03","read/sc_kh-L04","read/sc_kh-L05","read/sc_kh-L06","read/sc_kh-L07","read/sc_kh-L08","read/sc_kh-L09","read/sc_kh-L10","read/sc_kh-L11","read/sc_kh-L12","read/sc_kh-L13","read/sc_kh-L14","read/sc_kh-L15","read/sc_kh-L16","read/sc_kh-L17","read/sc_kh-L18","read/sc_kh-n01","read/sc_kh-n02","read/sc_kh-n03","read/sc_kh-n04","read/sc_kh-n05","read/sc_kh-n06","read/sc_kh-n07","read/sc_kh-n08","read/sc_kh-n09","read/sc_kh-n10","read/sc_kh-n11","read/sc_kh-n12","read/sc_kh-n13","read/sc_kh-n14","read/sc_khao-mi-ma","read/sc_khru-yuen","read/sc_ma-wing","read/sc_mae-kin","read/sc_mae-non","read/sc_mae-sue-som","read/sc_maew-kin-pla","read/sc_maew-non","read/sc_mu-uan","read/sc_nong-ab-nam","read/sc_nong-duem","read/sc_nong-len-maew","read/sc_nu-lek","read/sc_ped-wai","read/sc_phi-du-dao","read/sc_phi-sung","read/sc_po-an","read/sc_po-khap-rot","read/sc_po-pa-chan","read/sc_pu-doen","read/sc_pu-pluk","read/sc_rao-rak-khru","read/sc_rao-rak-mae","read/sc_ta-ma","read/sc_ta-ma-ha","read/sc_ta-ma-ha-ka","read/sc_thoe-chob-nom","read/sc_thoe-si-daeng"]}};
/* ---- primary-arena/10-engine.js ---- */
/* ===== Engine: ตัววาด 3D + แสงเรือง (bloom) + โทนสีภาพยนตร์ + มุมมืด + ภาพสั่นตอนโดนตี =====
   วาดฉากลงเป้า HDR แล้วผ่านชุดเชดเดอร์: ตัดส่วนสว่าง › เบลอแบบลดขนาดหลายชั้น › รวมกลับ › ACES › sRGB
   ความละเอียดภาพปรับเองตามความเร็วเครื่อง (dynamic resolution): เครื่องแรงวาดละเอียดกว่าจอ (คมขึ้น) เครื่องช้าลดทีละขั้นให้ลื่น
   ผู้เล่นเลือกเองได้: อัตโนมัติ / คมสุด / สูง / ประหยัด (เก็บในเครื่อง) · มีเชดเดอร์เพิ่มความคมแบบไม่เกิดขอบขาว */
const Engine = (() => {
  const E = {};
  let renderer, W = 1, H = 1, dpr = 1, rtScene, bloomRTs = [], fsGeo, fsCam, fsScene, fsMesh;
  let matBright, matDown, matUp, matComp;
  const clock = { t: 0, dt: 0, last: performance.now(), scale: 1, hitstop: 0 };
  E.clock = clock;
  E.quality = 2; // 2 = สูง 1 = กลาง 0 = ประหยัด
  E.fx = { bloom: 0.3, threshold: 1.55, exposure: 1.04, vignette: 0.16, aberr: 0, flash: 0, flashColor: new THREE.Color(1, 1, 1), sat: 1.1, sharp: 0.3 };
  E.GFX = { auto: 'อัตโนมัติ', ultra: 'คมสุด', high: 'สูง', low: 'ประหยัด' };
  let dprTarget = 1, dprWant = 1, dprMin = 0.7, slowStreak = 0, fastStreak = 0, downs = 0;
  E.loops = new Set();
  let scene = null, camera = null, fpsAcc = 0, fpsN = 0, fpsT = 0, autoQ = true, fpsSkip = 2;

  const vsFull = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

  function fsMat(frag, uniforms) {
    return new THREE.ShaderMaterial({ vertexShader: vsFull, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  }

  function makeTargets() {
    rtScene && rtScene.dispose(); bloomRTs.forEach(r => r.dispose()); bloomRTs = [];
    const w = Math.max(1, Math.floor(W * dpr)), h = Math.max(1, Math.floor(H * dpr));
    rtScene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: E.quality >= 1 ? 4 : 0, depthBuffer: true });
    rtScene.texture.colorSpace = THREE.LinearSRGBColorSpace;
    const levels = E.quality >= 1 ? 5 : 4;
    let bw = Math.max(1, w >> 1), bh = Math.max(1, h >> 1);
    for (let i = 0; i < levels; i++) {
      bloomRTs.push(new THREE.WebGLRenderTarget(bw, bh, { type: THREE.HalfFloatType, depthBuffer: false }));
      bw = Math.max(1, bw >> 1); bh = Math.max(1, bh >> 1);
    }
  }

  E.init = function (canvas) {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0xbfe0f7, 1);
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
    E.mobile = mobile;
    E.quality = mobile ? 1 : 2;
    E.renderer = renderer;
    let g = 'low'; try { g = localStorage.getItem('kkhero_gfx') || 'low'; } catch (e) { }
    const q = new URLSearchParams(location.search).get('q');
    if (q !== null) g = ['low', 'high', 'ultra'][Math.max(0, Math.min(2, +q))];
    applyGfx(E.GFX[g] ? g : 'low');
    fsGeo = new THREE.BufferGeometry();
    fsGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    fsGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    fsScene = new THREE.Scene();
    fsMesh = new THREE.Mesh(fsGeo, null); fsMesh.frustumCulled = false; fsScene.add(fsMesh);
    matBright = fsMat(`uniform sampler2D tSrc; uniform float uTh; varying vec2 vUv;
      void main(){ vec3 c = texture2D(tSrc, vUv).rgb; float l = max(c.r, max(c.g, c.b));
        float k = smoothstep(uTh, uTh + 0.6, l); gl_FragColor = vec4(min(c * k, vec3(24.0)), 1.0); }`, { tSrc: { value: null }, uTh: { value: 0.8 } });
    /* เบลอแบบ dual-kawase: ลดขนาดทีละครึ่งแล้วขยายกลับ ได้แสงฟุ้งกว้างแต่เบาเครื่อง */
    matDown = fsMat(`uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec2 o = uTexel; vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
        s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb; s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb;
        s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb; s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb;
        gl_FragColor = vec4(s / 8.0, 1.0); }`, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    matUp = fsMat(`uniform sampler2D tSrc; uniform sampler2D tBase; uniform vec2 uTexel; uniform float uMix; varying vec2 vUv;
      void main(){ vec2 o = uTexel; vec3 s = vec3(0.0);
        s += texture2D(tSrc, vUv + vec2(-o.x * 2.0, 0.0)).rgb; s += texture2D(tSrc, vUv + vec2(o.x * 2.0, 0.0)).rgb;
        s += texture2D(tSrc, vUv + vec2(0.0, -o.y * 2.0)).rgb; s += texture2D(tSrc, vUv + vec2(0.0, o.y * 2.0)).rgb;
        s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb * 2.0; s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb * 2.0;
        s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb * 2.0; s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb * 2.0;
        gl_FragColor = vec4(s / 12.0 + texture2D(tBase, vUv).rgb * uMix, 1.0); }`,
      { tSrc: { value: null }, tBase: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: 1 } });
    matComp = fsMat(`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom, uExp, uVig, uAb, uFlash, uSat, uTime, uSharp;
      uniform vec3 uFlashC; uniform vec2 uRes, uTexel; varying vec2 vUv;
      vec3 aces(vec3 x){ const float a=2.51, b=0.03, c=2.43, d=0.59, e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
      vec3 tm(vec3 c, vec3 b){ return aces((c + b) * uExp); }
      void main(){
        vec2 d = vUv - 0.5; vec3 col;
        if (uAb > 0.0005) { vec2 off = d * uAb; col = vec3(texture2D(tScene, vUv + off).r, texture2D(tScene, vUv).g, texture2D(tScene, vUv - off).b); }
        else col = texture2D(tScene, vUv).rgb;
        vec3 bl = texture2D(tBloom, vUv).rgb * uBloom;
        col = tm(col, bl);
        if (uSharp > 0.001) { /* เพิ่มความคมแบบจำกัดในช่วงสีรอบข้าง (ไม่เกิดขอบขาว/ดำ) */
          vec3 n1 = tm(texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb, bl), n2 = tm(texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb, bl);
          vec3 n3 = tm(texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb, bl), n4 = tm(texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb, bl);
          vec3 mn = min(col, min(min(n1, n2), min(n3, n4))), mx = max(col, max(max(n1, n2), max(n3, n4)));
          col = clamp(col + (col * 4.0 - n1 - n2 - n3 - n4) * uSharp, mn, mx);
        }
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, uSat);
        float v = smoothstep(0.95, 0.25, length(d * vec2(uRes.x / uRes.y, 1.0)) * 1.05); col *= mix(1.0 - uVig, 1.0, v);
        col = mix(col, uFlashC, uFlash);
        gl_FragColor = vec4(toSRGB(clamp(col, 0.0, 1.0)), 1.0);
      }`, {
      tScene: { value: null }, tBloom: { value: null }, uBloom: { value: 1 }, uExp: { value: 1 }, uVig: { value: 0.4 }, uAb: { value: 0 },
      uFlash: { value: 0 }, uFlashC: { value: new THREE.Color() }, uSat: { value: 1 }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
      uSharp: { value: 0 }, uTexel: { value: new THREE.Vector2(1, 1) }
    });
    E.resize();
    addEventListener('resize', E.resize);
    renderer.setAnimationLoop(frame);
  };

  E.setQuality = function (q) {
    E.quality = q;
    renderer.shadowMap.enabled = q >= 1;
    E.resize();
    E.onQuality && E.onQuality(q);
  };
  /* ตั้งค่าภาพตามโหมด: ความละเอียดเป้าหมาย (เท่าของพิกเซลจอ) คุณภาพเงา/แสง และภาพผิวตัวละครชุดละเอียดสูง */
  function applyGfx(g) {
    E.gfx = g;
    const sys = devicePixelRatio || 1, mem = navigator.deviceMemory || 4;
    autoQ = g === 'auto'; slowStreak = fastStreak = downs = 0;
    if (g === 'ultra') { E.quality = 2; dprTarget = Math.max(1.5, Math.min(sys, 2)); E.hd = true; }
    else if (g === 'high') { E.quality = 2; dprTarget = Math.min(sys, E.mobile ? 1.5 : 1.6); E.hd = !E.mobile || mem >= 6; }
    else if (g === 'low') { E.quality = 0; dprTarget = Math.min(sys, 0.85); E.hd = false; }
    else { E.quality = E.mobile ? 1 : 2; dprTarget = E.mobile ? Math.min(sys, 1.75) : Math.max(1.25, Math.min(sys, 2)); E.hd = !E.mobile || mem >= 8; }
    dprWant = dprTarget; dprMin = Math.min(dprTarget, 0.7);
    renderer.shadowMap.enabled = E.quality >= 1;
    E.fx.sharp = E.quality >= 2 ? 0.3 : E.quality === 1 ? 0.22 : 0;
  }
  E.setGfx = function (g) {
    try { localStorage.setItem('kkhero_gfx', g); } catch (e) { }
    const hd0 = E.hd; applyGfx(g); E.resize(); E.onQuality && E.onQuality(E.quality);
    return hd0 !== E.hd; // true = ต้องเปิดเกมใหม่เพื่อเปลี่ยนชุดภาพผิวตัวละคร
  };
  E.pixelRatio = () => dpr;
  E.aniso = () => Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1);

  E.resize = function () {
    const el = renderer.domElement;
    W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight;
    /* จำกัดจำนวนพิกเซลรวม (จอใหญ่มาก ๆ ไม่ให้เกิน ~5 ล้านพิกเซล) */
    dpr = Math.min(dprWant, Math.sqrt(5.2e6 / Math.max(1, W * H)));
    renderer.setPixelRatio(1);
    renderer.setSize(Math.floor(W * dpr), Math.floor(H * dpr), false);
    makeTargets();
    if (camera) { camera.aspect = W / H; camera.updateProjectionMatrix(); }
    matComp.uniforms.uRes.value.set(W, H);
    matComp.uniforms.uTexel.value.set(1 / Math.max(1, Math.floor(W * dpr)), 1 / Math.max(1, Math.floor(H * dpr)));
    E.W = W; E.H = H;
  };

  E.use = function (sc, cam) { if (sc !== scene) { fpsSkip = 2; fpsAcc = fpsN = fpsT = 0; } scene = sc; camera = cam; if (cam) { cam.aspect = W / H; cam.updateProjectionMatrix(); } };
  E.scene = () => scene;
  E.camera = () => camera;

  function pass(mat, target) { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }

  function render() {
    if (!scene || !camera) { renderer.setRenderTarget(null); renderer.clear(); return; }
    renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(scene, camera);
    const fx = E.fx;
    let bloomTex = null;
    if (fx.bloom > 0.01) {
      matBright.uniforms.tSrc.value = rtScene.texture; matBright.uniforms.uTh.value = fx.threshold;
      pass(matBright, bloomRTs[0]);
      for (let i = 1; i < bloomRTs.length; i++) {
        matDown.uniforms.tSrc.value = bloomRTs[i - 1].texture;
        matDown.uniforms.uTexel.value.set(1 / bloomRTs[i - 1].width, 1 / bloomRTs[i - 1].height);
        pass(matDown, bloomRTs[i]);
      }
      /* ขยายกลับ: ผสมชั้นเล็กเข้าชั้นใหญ่ทีละขั้น (เขียนทับเป้าชั้นใหญ่ ใช้ชั้นเดิมเป็นฐาน) */
      for (let i = bloomRTs.length - 1; i > 0; i--) {
        matUp.uniforms.tSrc.value = bloomRTs[i].texture;
        matUp.uniforms.tBase.value = bloomRTs[i - 1].texture;
        matUp.uniforms.uTexel.value.set(1 / bloomRTs[i].width, 1 / bloomRTs[i].height);
        matUp.uniforms.uMix.value = 1;
        // เขียนลงเป้าชั่วคราวไม่ได้เพราะอ่านเป้าเดียวกัน › ใช้ swap กับ rtScene ไม่ได้ จึงผสมแบบบวกลงชั้นเล็กกว่าถัดไป
        pass(matUp, upTarget(i - 1));
        swapUp(i - 1);
      }
      bloomTex = bloomRTs[0].texture;
    }
    const u = matComp.uniforms;
    u.tScene.value = rtScene.texture; u.tBloom.value = bloomTex || blackTex(); u.uBloom.value = bloomTex ? fx.bloom : 0;
    u.uExp.value = fx.exposure; u.uVig.value = fx.vignette; u.uAb.value = fx.aberr; u.uFlash.value = fx.flash;
    u.uFlashC.value.copy(fx.flashColor); u.uSat.value = fx.sat; u.uTime.value = clock.t; u.uSharp.value = fx.sharp || 0;
    pass(matComp, null);
  }
  /* เป้าสำรองสำหรับขั้นขยาย (ขนาดเท่าชั้นนั้น) แล้วสลับเข้าแทน */
  const upRTs = [];
  function upTarget(i) {
    const b = bloomRTs[i];
    if (!upRTs[i] || upRTs[i].width !== b.width || upRTs[i].height !== b.height) {
      upRTs[i] && upRTs[i].dispose();
      upRTs[i] = new THREE.WebGLRenderTarget(b.width, b.height, { type: THREE.HalfFloatType, depthBuffer: false });
    }
    return upRTs[i];
  }
  function swapUp(i) { const t = bloomRTs[i]; bloomRTs[i] = upRTs[i]; upRTs[i] = t; }
  let _black = null;
  function blackTex() { if (!_black) { _black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); _black.needsUpdate = true; } return _black; }

  E.paused = false; // หยุดทั้งเกมชั่วคราว (เช่น มือถือหมุนเป็นแนวตั้ง) ไม่เดินเวลาและไม่วาดภาพ
  function frame() {
    const now = performance.now();
    if (E.paused) { clock.last = now; return; }
    let raw = Math.min(0.05, (now - clock.last) / 1000); clock.last = now;
    if (clock.hitstop > 0) { clock.hitstop -= raw; raw *= 0.06; }
    clock.raw = raw;
    clock.dt = raw * clock.scale;
    clock.t += clock.dt;
    E.fx.flash = Math.max(0, E.fx.flash - raw * 3.2);
    E.fx.aberr = Math.max(0, E.fx.aberr - raw * 0.03);
    E.loops.forEach(fn => { try { fn(clock.dt, raw); } catch (e) { console.error(e); } });
    render();
    /* ความละเอียดอัตโนมัติ: วัดทุก 2 วินาที ช้า › ลดความละเอียดทีละ 15% (สุดแล้วจึงลดเงา/แสง) เร็วต่อเนื่อง › เพิ่มกลับทีละ 10% */
    if (autoQ && !document.hidden) {
      fpsAcc += raw; fpsN++; fpsT += raw;
      if (fpsT > 2) {
        const fps = fpsN / fpsAcc;
        if (fpsSkip > 0) { fpsSkip--; } /* ช่วงแรกของฉากใหม่มีการคอมไพล์เชดเดอร์ ไม่นับ */
        else if (fps < 45) {
          slowStreak++; fastStreak = 0;
          if (slowStreak >= 2) {
            if (dprWant > dprMin + 0.01) { dprWant = Math.max(dprMin, dprWant * 0.85); downs++; E.resize(); }
            else if (E.quality > 0) { E.setQuality(E.quality - 1); }
            slowStreak = 0;
          }
        } else if (fps > 56) {
          fastStreak++; slowStreak = 0;
          if (fastStreak >= 3 && dprWant < dprTarget - 0.01 && downs < 4) { dprWant = Math.min(dprTarget, dprWant * 1.1); E.resize(); fastStreak = 0; }
        } else { slowStreak = 0; fastStreak = 0; }
        E.fps = Math.round(fps);
        fpsAcc = 0; fpsN = 0; fpsT = 0;
      }
    }
  }

  E.hitstop = (s) => { clock.hitstop = Math.max(clock.hitstop, s); };
  E.flash = (hex, a) => { E.fx.flashColor.set(hex); E.fx.flash = Math.max(E.fx.flash, a); };
  E.kick = (a) => { E.fx.aberr = Math.max(E.fx.aberr, a); };
  E.slowmo = (s) => { clock.scale = s; };
  E.snapshot = () => renderer.domElement.toDataURL('image/png');
  return E;
})();

/* ---- primary-arena/15-sfx.js ---- */
/* ===== Sfx: เสียงประกอบสมจริง (6 ธ.ค. 69)
   - เสียงจริงจากไฟล์ assets/sfx/*.mp3 (Mixkit + CC0 ดู assets/sfx/README.txt) ผสมเสียงสังเคราะห์เป็นชั้นเนื้อเสียง (แรงกระแทกต่ำ ๆ)
   - เสียงมีตำแหน่ง: ดังซ้าย/ขวาตามทิศที่เกิดเมื่อเทียบกับกล้อง ไกลแล้วเบาและทุ้มลง + เสียงก้องสนามกลางแจ้ง (convolver สร้างเอง)
   - สุ่มระดับเสียงและความดังทุกครั้ง ไม่ให้ซ้ำแบบเครื่องจักร · จำกัดจำนวนเสียงพร้อมกัน · บรรยากาศป่าวนต่อเนื่อง
   - ไฟล์ยังโหลดไม่เสร็จ: ใช้เสียงสังเคราะห์แทน เกมไม่ต้องรอ ===== */
const Sfx = (() => {
  const S = {};
  S.base = 'assets/sfx/';
  let ctx = null, out = null, bus = null, revIn = null, noiseBuf = null, muted = false, voices = 0;
  try { muted = localStorage.getItem('kkhero_mute') === '1'; } catch (e) { }
  const bufs = {};
  const IDS = ['v3', 'v2', 'v1', 'vfight', 'vhunt', 'swish1', 'swish2', 'swish3', 'swish4', 'heavyswing', 'swoosh', 'slash1', 'slash2', 'pierce', 'clash1', 'clash2', 'clash3', 'ring', 'shieldhit',
    'thunk1', 'thunk2', 'spell1', 'spell2', 'zap', 'shatter', 'thunder', 'boom1', 'boom2', 'stomp', 'rock1', 'rock2', 'rock3', 'rock4', 'fire1', 'fire2', 'fire3',
    'incoming', 'slime1', 'slime2', 'gem1', 'gem2', 'coins', 'howl', 'bark1', 'bark2', 'growl1', 'growl2', 'growl3', 'growl4', 'roar1', 'roar2', 'roar3',
    'roar4', 'roar5', 'roar6', 'mgrowl1', 'mgrowl2', 'breath', 'hurt1', 'hurt2', 'hurt3', 'die'];
  S.muted = () => muted;
  S.debug = () => ({ state: ctx && ctx.state, loaded: Object.keys(bufs).length, of: IDS.length, voices, amb: !!ambSrc, ambLoaded: !!ambBuf });
  S.level = () => { if (!S.meter) return 0; const a = new Float32Array(S.meter.fftSize); S.meter.getFloatTimeDomainData(a); let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i])); return m; };
  S.ready = () => Object.keys(bufs).length;

  /* เสียงก้อง: ลานหินกลางแจ้ง (สั้น สะท้อนเบา ไม่ก้องแบบห้องปิด) */
  function makeIR(dur, decay) {
    const sr = ctx.sampleRate, n = Math.floor(sr * dur), b = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n, w = Math.random() * 2 - 1;
        lp += (w - lp) * (0.12 + 0.5 * (1 - t)); // ยิ่งท้ายยิ่งทุ้ม
        d[i] = (i < sr * 0.012 ? 0 : lp) * Math.pow(1 - t, decay);
      }
    }
    return b;
  }
  function decode(ab) { return new Promise((ok, bad) => { const p = ctx.decodeAudioData(ab, ok, bad); if (p && p.then) p.then(ok, bad); }); }
  function loadAll() {
    let i = 0;
    const next = () => {
      if (i >= IDS.length) return;
      const id = IDS[i++];
      fetch(S.base + id + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(decode).then(b => { bufs[id] = b; }).catch(() => { }).then(next);
    };
    for (let k = 0; k < 4; k++) next(); // โหลดขนาน 4 ไฟล์
  }
  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    out = ctx.createGain(); out.gain.value = muted ? 0 : 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = 0.003; comp.release.value = 0.2;
    bus = ctx.createGain(); bus.gain.value = 0.8;
    bus.connect(comp); comp.connect(out); out.connect(ctx.destination);
    S.meter = ctx.createAnalyser(); S.meter.fftSize = 2048; out.connect(S.meter); // ใช้ตรวจว่ามีเสียงออกจริง (ทดสอบ)
    const rev = ctx.createConvolver(); rev.buffer = makeIR(1.5, 3.2);
    revIn = ctx.createGain(); revIn.gain.value = 1; revIn.connect(rev); const rg = ctx.createGain(); rg.gain.value = 0.32; rev.connect(rg); rg.connect(comp);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    loadAll();
    if (ambWant) ambStart();
    return true;
  }
  const wake = () => { if (init() && ctx.state === 'suspended') ctx.resume(); };
  addEventListener('pointerdown', wake, { capture: true });
  addEventListener('keydown', wake, { capture: true });
  S.mute = (m) => {
    muted = m; try { localStorage.setItem('kkhero_mute', m ? '1' : '0'); } catch (e) { }
    if (out) out.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.05);
  };

  /* ---------- ตำแหน่งเสียงเทียบกับกล้อง ---------- */
  const camP = { x: 0, y: 0, z: 0 }, camR = { x: 1, y: 0, z: 0 };
  function space(at) {
    if (!at || typeof Engine === 'undefined' || !Engine.camera || !Engine.camera()) return { g: 1, pan: 0, lp: 22000, send: 0.18 };
    const cam = Engine.camera(); const e = cam.matrixWorld.elements;
    camP.x = e[12]; camP.y = e[13]; camP.z = e[14]; camR.x = e[0]; camR.y = e[1]; camR.z = e[2];
    const dx = at.x - camP.x, dy = (at.y || 0) - camP.y, dz = at.z - camP.z, d = Math.hypot(dx, dy, dz) || 1;
    const ref = 9; // ระยะกล้องถึงตัวผู้เล่น: ดังเต็มที่
    const g = Math.max(0.06, Math.min(1, ref / Math.max(ref, d)));
    const pan = Math.max(-1, Math.min(1, (dx * camR.x + dy * camR.y + dz * camR.z) / d)) * 0.8;
    return { g, pan, lp: Math.max(1400, 22000 * Math.pow(g, 1.6)), send: 0.16 + (1 - g) * 0.45 };
  }
  /* ปลายทางของเสียงหนึ่งเสียง: gain › (lowpass) › pan › bus + ส่งเข้าเสียงก้อง */
  function chain(vol, sp, o, t, life) {
    const g = ctx.createGain(); g.gain.value = vol;
    let node = g;
    const lpF = Math.min(sp.lp, o.lp || 22000);
    if (lpF < 20000) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lpF; f.Q.value = 0.5; node.connect(f); node = f; }
    if (o.hp) { const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = o.hp; node.connect(f); node = f; }
    let p = node;
    if (ctx.createStereoPanner && sp.pan) { p = ctx.createStereoPanner(); p.pan.value = sp.pan; node.connect(p); }
    p.connect(bus);
    const s = ctx.createGain(); s.gain.value = (o.wet != null ? o.wet : sp.send); p.connect(s); s.connect(revIn);
    voices++; setTimeout(() => { voices--; }, (t - ctx.currentTime + life) * 1000 + 50);
    return g;
  }
  const last = {};
  const pickId = (ids) => {
    if (typeof ids === 'string') return ids;
    const ok = ids.filter(i => bufs[i]); if (!ok.length) return null;
    const key = ids.join(); let i = Math.floor(Math.random() * ok.length);
    if (ok.length > 1 && ok[i] === last[key]) i = (i + 1) % ok.length;
    return (last[key] = ok[i]);
  };
  /* เล่นไฟล์เสียง: คืน false ถ้ายังไม่มีไฟล์ (ให้ผู้เรียกใช้เสียงสังเคราะห์แทน) */
  function smp(ids, o) {
    o = o || {};
    const id = pickId(ids), b = id && bufs[id]; if (!b) return false;
    if (voices > 28 && !o.must) return true;
    const sp = o.sp || space(o.at);
    const t = ctx.currentTime + (o.delay || 0);
    const src = ctx.createBufferSource(); src.buffer = b;
    const vary = o.vary != null ? o.vary : 0.07;
    src.playbackRate.value = (o.rate || 1) * (1 + (Math.random() * 2 - 1) * vary);
    const vol = (o.vol != null ? o.vol : 1) * (0.88 + Math.random() * 0.24) * sp.g;
    const life = Math.min(b.duration, o.dur || 99) / src.playbackRate.value;
    const g = chain(vol, sp, o, t, life);
    if (o.dur) { g.gain.setValueAtTime(vol, t + Math.max(0, life - 0.12)); g.gain.linearRampToValueAtTime(0.0001, t + life); }
    src.connect(g); src.start(t, o.off || 0, o.dur ? o.dur : undefined);
    return true;
  }
  /* เสียงสังเคราะห์ (ชั้นเนื้อเสียง/สำรอง) */
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function tone(type, f0, f1, dur, vol, o) {
    o = o || {}; const sp = o.sp || space(o.at);
    const t = ctx.currentTime + (o.delay || 0); const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(f0, t); if (f1) osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, o.a || 0.005, vol * sp.g, dur); osc.connect(g); g.connect(chain(1, sp, o, t, dur + 0.1)); osc.start(t); osc.stop(t + dur + 0.05);
  }
  function noise(dur, vol, fType, f0, f1, o) {
    o = o || {}; const sp = o.sp || space(o.at);
    const t = ctx.currentTime + (o.delay || 0); const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = fType || 'bandpass'; fl.frequency.setValueAtTime(f0 || 2000, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); fl.Q.value = o.q || 0.9;
    const g = ctx.createGain(); env(g, t, o.a || 0.004, vol * sp.g, dur); s.connect(fl); fl.connect(g); g.connect(chain(1, sp, o, t, dur + 0.1));
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  /* แรงกระแทกต่ำ ๆ (เนื้อเสียงหนัก) */
  const thump = (vol, o, f0) => tone('sine', f0 || 110, 38, 0.22, vol, o);
  /* สายธนูดีด: Karplus-Strong (สายสั่นจริงทางฟิสิกส์ ไม่ใช่เสียงบี๊บ) */
  let bowBuf = null;
  function bowString() {
    if (!bowBuf) {
      const sr = ctx.sampleRate, n = Math.floor(sr * 0.32), P = Math.floor(sr / 128); bowBuf = ctx.createBuffer(1, n, sr);
      const d = bowBuf.getChannelData(0), ring = new Float32Array(P); for (let i = 0; i < P; i++) ring[i] = Math.random() * 2 - 1;
      for (let i = 0; i < n; i++) { const j = i % P, nx = (j + 1) % P; const v = ring[j]; ring[j] = (ring[j] + ring[nx]) * 0.496; d[i] = v * (1 - i / n); }
    }
    return bowBuf;
  }

  /* ---------- เสียงมอนสเตอร์แต่ละตัว: [ไฟล์], อัตราเร็ว (ต่ำ = ทุ้มใหญ่), ความดัง ---------- */
  const MV = {
    wolf: { growl: [['growl1', 'growl4'], 1.05, 0.7], roar: [['howl'], 0.92, 0.95], bite: [['bark1', 'bark2'], 0.82, 0.85], hurt: [['hurt2', 'hurt1'], 1.05, 0.7], die: [['die'], 1.35, 0.9] },
    bull: { growl: [['breath', 'growl2'], 0.7, 0.8], roar: [['roar2', 'roar1'], 0.95, 1], bite: [['growl2'], 0.75, 0.7], hurt: [['hurt1'], 0.78, 0.8], die: [['die'], 1.0, 1] },
    mush: { growl: [['growl3', 'growl4'], 0.82, 0.7], roar: [['roar6', 'roar5'], 0.8, 1], bite: [['growl3'], 0.9, 0.6], hurt: [['hurt3'], 0.85, 0.8], die: [['die'], 0.9, 1] },
    ogre: { growl: [['growl1', 'growl2'], 0.68, 0.85], roar: [['roar3', 'roar5'], 0.72, 1], bite: [['growl2'], 0.7, 0.75], hurt: [['hurt1', 'hurt3'], 0.68, 0.85], die: [['die'], 0.75, 1] },
    dragon: { growl: [['mgrowl1', 'mgrowl2'], 0.72, 0.85], roar: [['roar4', 'roar2', 'roar5'], 0.66, 1], bite: [['roar4'], 0.85, 0.8], hurt: [['hurt3'], 0.62, 0.9], die: [['die', 'roar2'], 0.6, 1] },
    // บอสเพิ่ม 7 ธ.ค. 69: ใช้เสียงชุดเดิม ปรับระดับเสียงตามขนาดและชนิดตัว (หุ่นยนต์ใช้เสียงไฟฟ้า/โลหะ)
    spider: { growl: [['slime1', 'growl3'], 1.5, 0.6], roar: [['roar6', 'growl4'], 1.45, 0.85], bite: [['slime2'], 1.3, 0.7], hurt: [['hurt3'], 1.5, 0.7], die: [['die'], 1.5, 0.8] },
    raptor: { growl: [['growl1', 'growl4'], 1.35, 0.7], roar: [['roar4', 'roar2'], 1.4, 0.95], bite: [['bark1', 'bark2'], 1.1, 0.8], hurt: [['hurt2'], 1.3, 0.7], die: [['die'], 1.4, 0.9] },
    snake: { growl: [['breath'], 1.7, 0.75], roar: [['breath', 'roar6'], 1.35, 0.85], bite: [['slime2'], 1.2, 0.7], hurt: [['hurt3'], 1.4, 0.7], die: [['die'], 1.3, 0.8] },
    orc: { growl: [['growl1', 'growl2'], 0.85, 0.85], roar: [['roar3', 'roar5'], 0.88, 1], bite: [['growl2'], 0.85, 0.75], hurt: [['hurt1', 'hurt3'], 0.85, 0.85], die: [['die'], 0.9, 1] },
    stego: { growl: [['breath', 'growl2'], 0.62, 0.85], roar: [['roar2', 'roar1'], 0.74, 1], bite: [['growl2'], 0.66, 0.7], hurt: [['hurt1'], 0.66, 0.8], die: [['die'], 0.8, 1] },
    skel: { growl: [['mgrowl1', 'mgrowl2'], 1.25, 0.6], roar: [['roar5'], 1.15, 0.85], bite: [['growl3'], 1.3, 0.6], hurt: [['hurt3'], 1.25, 0.7], die: [['die'], 1.2, 0.9] },
    trice: { growl: [['breath', 'growl2'], 0.56, 0.9], roar: [['roar1', 'roar2'], 0.7, 1], bite: [['growl2'], 0.6, 0.75], hurt: [['hurt1'], 0.6, 0.85], die: [['die'], 0.7, 1] },
    leela: { growl: [['zap'], 0.7, 0.45], roar: [['zap', 'spell2'], 0.55, 0.8], bite: [['zap'], 0.9, 0.5], hurt: [['ring'], 0.75, 0.5], die: [['thunder'], 1.2, 0.8] },
    titan: { growl: [['zap'], 0.5, 0.5], roar: [['zap', 'spell2'], 0.42, 0.9], bite: [['zap'], 0.7, 0.55], hurt: [['ring'], 0.55, 0.55], die: [['thunder'], 0.9, 0.9] },
    trex: { growl: [['mgrowl1', 'mgrowl2'], 0.6, 0.95], roar: [['roar4', 'roar2', 'roar5'], 0.55, 1], bite: [['roar4'], 0.75, 0.85], hurt: [['hurt3'], 0.55, 0.9], die: [['die', 'roar2'], 0.5, 1] },
    // บอสเกมประถม 13 ตัว (8 ธ.ค. 69): ใช้ไฟล์เสียงชุดเดิม ปรับระดับเสียงให้เข้ากับตัว ตัวเล็กเสียงแหลม ตัวใหญ่เสียงทุ้ม
    slime: { growl: [['slime1', 'slime2'], 1.3, 0.65], roar: [['slime2', 'growl3'], 1.1, 0.85], bite: [['slime1'], 1.5, 0.7], hurt: [['slime2'], 1.7, 0.7], die: [['slime1'], 0.8, 0.8] },
    cactoro: { growl: [['growl3', 'swish2'], 1.5, 0.65], roar: [['roar6'], 1.5, 0.85], bite: [['pierce'], 1.2, 0.7], hurt: [['hurt3'], 1.6, 0.7], die: [['die'], 1.6, 0.8] },
    bunny: { growl: [['bark2', 'growl4'], 1.7, 0.65], roar: [['bark1', 'howl'], 1.6, 0.85], bite: [['bark1'], 1.8, 0.7], hurt: [['hurt2'], 1.7, 0.7], die: [['die'], 1.7, 0.8] },
    bee: { growl: [['zap'], 1.6, 0.5], roar: [['zap', 'roar6'], 1.4, 0.7], bite: [['pierce'], 1.5, 0.55], hurt: [['hurt3'], 1.8, 0.55], die: [['die'], 1.7, 0.65] },
    yeti: { growl: [['breath', 'growl2'], 0.8, 0.75], roar: [['roar1', 'roar3'], 0.9, 0.95], bite: [['growl2'], 0.85, 0.8], hurt: [['hurt1'], 0.85, 0.8], die: [['die'], 0.9, 0.9] },
    alien: { growl: [['spell1', 'zap'], 1.2, 0.55], roar: [['spell2', 'roar6'], 1.25, 0.75], bite: [['zap'], 1.3, 0.6], hurt: [['ring'], 1.2, 0.6], die: [['die'], 1.4, 0.7] },
    squidle: { growl: [['slime2', 'breath'], 1.1, 0.65], roar: [['slime1', 'roar6'], 1.0, 0.85], bite: [['slime2'], 1.3, 0.7], hurt: [['hurt3'], 1.4, 0.7], die: [['slime1'], 0.7, 0.8] },
    glub: { growl: [['slime1', 'growl4'], 1.0, 0.65], roar: [['roar6', 'slime2'], 0.95, 0.85], bite: [['slime2'], 1.1, 0.7], hurt: [['hurt3'], 1.2, 0.7], die: [['die'], 1.2, 0.8] },
    hywirl: { growl: [['swish3', 'breath'], 1.3, 0.65], roar: [['howl', 'swoosh'], 1.2, 0.85], bite: [['bark2'], 1.3, 0.7], hurt: [['hurt2'], 1.4, 0.7], die: [['die'], 1.4, 0.8] },
    goleling: { growl: [['rock1', 'rock2'], 0.9, 0.75], roar: [['rock3', 'roar5'], 0.8, 0.95], bite: [['rock4'], 0.9, 0.8], hurt: [['rock2'], 1.1, 0.8], die: [['shatter'], 0.8, 0.9] },
    ghost: { growl: [['breath'], 1.5, 0.55], roar: [['howl', 'breath'], 1.3, 0.75], bite: [['swoosh'], 1.2, 0.6], hurt: [['hurt3'], 1.5, 0.6], die: [['breath'], 0.7, 0.7] },
    tribal: { growl: [['growl1', 'growl4'], 1.15, 0.65], roar: [['roar3', 'roar5'], 1.1, 0.85], bite: [['growl2'], 1.1, 0.7], hurt: [['hurt1'], 1.15, 0.7], die: [['die'], 1.1, 0.8] },
    alpaking: { growl: [['breath', 'mgrowl1'], 0.9, 0.8], roar: [['roar2', 'roar4'], 0.85, 1.0], bite: [['growl2'], 0.9, 0.85], hurt: [['hurt1', 'hurt3'], 0.9, 0.85], die: [['die'], 0.85, 0.95] }
  };
  function mvoice(o) {
    const v = (MV[o.mon] || MV.ogre)[o.kind] || MV.ogre.growl;
    const sp = space(o.at);
    const ok = smp(v[0], { sp, rate: v[1], vol: v[2] * (o.vol || 1), vary: 0.05, wet: sp.send + 0.12, must: true });
    // ตัวใหญ่: ซ้อนเสียงคำรามอีกชั้นต่ำลงหนึ่งช่วง ให้ฟังหนักแน่น
    if (ok && o.kind === 'roar' && o.mon !== 'wolf') smp(v[0], { sp, rate: v[1] * 0.62, vol: v[2] * 0.55, delay: 0.03, vary: 0.02 });
    if (ok && o.kind === 'roar' && o.mon === 'wolf') smp(['howl'], { sp, rate: 0.78, vol: 0.5, delay: 0.42 });
    if (!ok) { tone('sawtooth', 95, 62, o.kind === 'roar' ? 1.0 : 0.45, 0.16, { sp }); noise(o.kind === 'roar' ? 1.0 : 0.45, 0.25, 'bandpass', 520, 260, { sp, q: 2 }); }
    if (o.kind === 'roar') thump(0.35, { sp }, 70);
  }

  /* ---------- ตัวเลือกเสียงตามเหตุการณ์ ---------- */
  S.play = function (name, o) {
    if (muted || !init()) return;
    o = o || {};
    const key = name + (o.kind || o.style || o.mon || '');
    const now = performance.now(); if (last['t' + key] && now - last['t' + key] < (o.gap || 45)) return; last['t' + key] = now;
    const at = o.at, sp = space(at), q = o.quiet ? 0.45 : 1;
    switch (name) {
      case 'swing': {
        if (o.style === 'great' || o.heavy) { smp('heavyswing', { sp, rate: o.style === 'great' ? 0.8 : 1.05, vol: 0.75 * q }) || noise(0.3, 0.3 * q, 'bandpass', 500, 1600, { sp }); noise(0.25, 0.08 * q, 'lowpass', 300, 120, { sp }); }
        else smp(['swish1', 'swish2', 'swish3', 'swish4'], { sp, rate: o.style === 'dual' ? 1.18 : 1, vol: 0.6 * q }) || noise(0.16, 0.25 * q, 'bandpass', 900, 3800, { sp });
        break;
      }
      case 'bow': {
        const t = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = bowString(); src.playbackRate.value = 0.9 + Math.random() * 0.2;
        const g = chain(0.5 * sp.g * q, sp, { lp: 3800 }, t, 0.35); src.connect(g); src.start(t);
        smp(['swish2', 'swish3'], { sp, rate: 1.55, vol: 0.45 * q, delay: 0.015 }) || noise(0.1, 0.15 * q, 'highpass', 3000, 0, { sp });
        break;
      }
      case 'cast': smp(['spell1', 'spell2'], { sp, rate: o.big ? 0.78 : 1.05, vol: 0.55 * q }) || tone('sine', 700, 1500, 0.14, 0.18 * q, { sp }); break;
      case 'shoot': smp(['spell2'], { sp, vol: 0.5 * q }) || tone('sine', 700, 1500, 0.14, 0.18 * q, { sp }); break;
      case 'hit': {
        const big = o.big ? 1 : 0;
        if (o.style === 'boss') { smp('stomp', { sp, vol: 0.7, rate: 1.35, dur: 0.4 }) || noise(0.15, 0.5, 'lowpass', 1800, 200, { sp }); smp(['thunk1', 'thunk2'], { sp, vol: 0.5, rate: 0.6 }); }
        else if (o.proj === 'arrow') { smp(['thunk1', 'thunk2'], { sp, vol: 0.85, rate: 1 - big * 0.2 }); smp('pierce', { sp, vol: 0.35, rate: 1.25 }); }
        else if (o.proj) { smp('zap', { sp, vol: 0.4, rate: 0.85 }); smp('spell2', { sp, vol: 0.45, rate: 0.62 }) || noise(0.12, 0.35, 'lowpass', 2600, 300, { sp }); }
        else if (o.style === 'great' || o.heavy) { smp(['slash1', 'slash2'], { sp, vol: 0.85, rate: 0.78 }) || noise(0.12, 0.5, 'lowpass', 2600, 300, { sp }); smp('rock4', { sp, vol: 0.3, rate: 0.7 }); }
        else smp(['slash1', 'slash2', 'pierce'], { sp, vol: 0.72, rate: o.style === 'dual' ? 1.12 : 1 }) || noise(0.09, 0.5, 'lowpass', 2600, 300, { sp });
        thump((o.heavy || big ? 0.42 : 0.26) * (o.style === 'boss' ? 1.4 : 1), { sp }, big ? 85 : 120);
        if (o.crit) { smp('ring', { sp, vol: 0.5, rate: 1 + Math.random() * 0.25 }) || tone('sine', 1200, 1800, 0.12, 0.12, { sp }); }
        break;
      }
      case 'crit': S.play('hit', Object.assign({}, o, { crit: true })); break;
      case 'block': (o.shield ? smp(['shieldhit', 'clash2', 'clash3'], { sp, vol: 0.85, rate: 0.82 }) : smp(['clash1', 'clash2'], { sp, vol: 0.8 })) || tone('triangle', 900, 700, 0.12, 0.25, { sp }); thump(0.18, { sp }, 160); break;
      case 'dodge': smp('swoosh', { sp, rate: 1.7, vol: 0.32, dur: 0.5 }) || noise(0.22, 0.18, 'bandpass', 500, 1400, { sp }); noise(0.16, 0.08, 'bandpass', 700, 300, { sp, delay: 0.12 }); break;
      case 'step': { // รองเท้าบนลานหิน
        noise(0.045, 0.07 * (o.vol || 1), 'bandpass', 1500 + Math.random() * 1600, 0, { sp, q: 1.4, wet: 0.06 });
        tone('sine', 95 + Math.random() * 20, 60, 0.05, 0.05 * (o.vol || 1), { sp, wet: 0 });
        break;
      }
      case 'skill': skill(o.kind, sp); break;
      case 'ult': smp('thunder', { sp, vol: 0.75, dur: 2.4 }) || noise(0.7, 0.3, 'lowpass', 600, 4000, { sp }); tone('sawtooth', 110, 440, 0.6, 0.12, { sp }); smp('swoosh', { sp, vol: 0.5, rate: 0.8 }); break;
      case 'boom': smp(['boom1', 'boom2'], { sp, vol: 0.9 * (o.vol || 1), dur: o.short ? 1.3 : 2.4 }) || noise(0.5, 0.6, 'lowpass', 1200, 80, { sp }); thump(0.5 * (o.vol || 1), { sp }, 80); break;
      case 'heal': [523, 659, 784].forEach((f, i) => tone('sine', f, 0, 0.3, 0.11, { sp, delay: i * 0.07 })); smp('gem1', { sp, rate: 1.3, vol: 0.35 }); break;
      case 'right': smp('gem2', { rate: 1.25, vol: 0.55 }); [660, 880, 1320].forEach((f, i) => tone('triangle', f, 0, 0.2, 0.15, { delay: i * 0.08 })); break;
      case 'wrong': tone('square', 220, 150, 0.3, 0.16); tone('square', 165, 120, 0.32, 0.12, { delay: 0.05 }); break;
      case 'crystal': smp(['gem1', 'gem2'], { sp, vol: 0.7 }); [1046, 1568, 2093].forEach((f, i) => tone('sine', f, 0, 0.35, 0.07, { sp, delay: i * 0.06 })); break;
      case 'buy': smp('coins', { vol: 0.8 }) || [784, 988, 1175, 1568].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.15, { delay: i * 0.06 })); break;
      case 'count': { // นับถอยหลังก่อนสู้: เสียงพาก (ไฟล์ v3 v2 v1 vfight vhunt) + เสียงจังหวะสังเคราะห์
        if (o.n > 0) { smp('v' + o.n, { vol: 1.15, vary: 0, wet: 0.2, must: true }); tone('triangle', 392, 392, 0.16, 0.16); tone('sine', 196, 150, 0.22, 0.2); }
        else { smp(o.voice || 'vfight', { vol: 1.2, vary: 0, wet: 0.25, must: true }); [523, 784, 1046].forEach((f, i) => tone('triangle', f, 0, 0.5, 0.2, { delay: i * 0.03 })); noise(0.5, 0.22, 'highpass', 2500, 0); thump(0.4, { g: 1, pan: 0, lp: 22000, send: 0.2 }, 60); }
        break;
      }
      case 'win': [523, 659, 784, 1046].forEach((f, i) => { tone('triangle', f, 0, 0.45, 0.34, { delay: i * 0.12 }); tone('sine', f * 2, 0, 0.3, 0.1, { delay: i * 0.12 }); }); smp('coins', { vol: 0.5, delay: 0.5 }); break;
      case 'lose': [392, 330, 262].forEach((f, i) => { tone('sine', f, 0, 0.5, 0.3, { delay: i * 0.18 }); tone('triangle', f / 2, 0, 0.5, 0.12, { delay: i * 0.18 }); }); break;
      case 'ko': smp(['thunk1', 'thunk2'], { sp, rate: 0.55, vol: 0.75 }); thump(0.45, { sp, delay: 0.05 }, 90); smp('rock4', { sp, rate: 0.6, vol: 0.25, delay: 0.08 }); break;
      case 'click': tone('sine', 1200, 900, 0.05, 0.07); break;
      // ---------- มอนสเตอร์ ----------
      case 'mvoice': mvoice(o); break;
      case 'mstep': { // เท้าตัวใหญ่กระทบพื้น (ยิ่งใหญ่ยิ่งทุ้ม)
        const s = o.size || 3;
        smp('stomp', { sp, rate: 2.1 - s * 0.28, vol: (0.12 + s * 0.05) * (o.vol || 1), dur: 0.45, wet: 0.08 }) || thump(0.12 + s * 0.04, { sp }, 70);
        if (s > 3.2) thump(0.08 * s, { sp }, 60);
        break;
      }
      case 'wing': smp('heavyswing', { sp, rate: 0.48, vol: 0.3, vary: 0.04 }) || noise(0.4, 0.2, 'lowpass', 500, 150, { sp }); break;
      case 'mswing': smp('heavyswing', { sp, rate: 0.62, vol: 0.85 }) || noise(0.35, 0.3, 'bandpass', 400, 1200, { sp }); noise(0.3, 0.1, 'lowpass', 260, 100, { sp }); break;
      case 'mimpact': {
        const fx = o.fx || '';
        if (fx === 'fireRing') { smp(['boom1', 'boom2'], { sp, vol: 1, dur: 2.0 }); smp(['fire1', 'fire2'], { sp, vol: 0.9, rate: 0.7 }); thump(0.6, { sp }, 65); break; }
        if (o.kind === 'claw') { smp(['slash1', 'slash2'], { sp, rate: 0.62, vol: 0.85 }); break; }
        smp('stomp', { sp, vol: o.heavy ? 1 : 0.75, rate: o.heavy ? 0.85 : 1.1 }) || noise(0.4, 0.6, 'lowpass', 900, 80, { sp });
        smp(['rock1', 'rock2', 'rock3'], { sp, vol: fx ? 0.8 : 0.45, delay: 0.03 });
        if (fx === 'spikes' || fx === 'spikesLine') smp(['rock2', 'rock3'], { sp, vol: 0.7, rate: 1.2, delay: 0.12 });
        thump(o.heavy ? 0.55 : 0.35, { sp }, 70);
        break;
      }
      case 'rockhit': smp('rock1', { sp, vol: 0.95 }); smp('stomp', { sp, vol: 0.8, rate: 0.95 }); thump(0.5, { sp }, 70); break;
      case 'firehit': smp(['boom1', 'boom2'], { sp, vol: 0.7, dur: 1.3, rate: 1.15 }); smp('fire3', { sp, vol: 0.7 }); thump(0.4, { sp }, 80); break;
      case 'throw': smp('heavyswing', { sp, rate: 0.7, vol: 0.7 }); break;
      case 'firecast': smp(['fire1', 'fire2'], { sp, vol: 0.9, rate: 0.85 }) || noise(0.8, 0.35, 'lowpass', 1600, 300, { sp }); noise(0.6, 0.12, 'lowpass', 400, 120, { sp }); break;
      case 'incoming': smp('incoming', { sp, vol: 0.5, rate: o.rate || 1 }); break;
      case 'spore': smp(['slime1', 'slime2'], { sp, vol: 0.7, rate: 0.85 }); noise(0.7, 0.12, 'highpass', 3500, 0, { sp, a: 0.1 }); break;
      case 'topple': smp('stomp', { sp, vol: 1, rate: 0.7 }); smp(['rock1', 'rock3'], { sp, vol: 0.7, delay: 0.06 }); thump(0.7, { sp }, 55); break;
      case 'charge': smp('swoosh', { sp, rate: 0.6, vol: 0.6 }); break;
    }
  };
  /* สกิลแต่ละชนิดมีเสียงของตัวเอง */
  function skill(kind, sp) {
    switch (kind) {
      case 'dash3': case 'flash': smp('swoosh', { sp, rate: 1.4, vol: 0.6, dur: 0.6 }); smp(['swish2', 'swish3'], { sp, vol: 0.5, delay: 0.08 }); break;
      case 'reflect': smp(['shieldhit', 'clash2'], { sp, vol: 0.7 }); smp('ring', { sp, vol: 0.5, rate: 1.2, delay: 0.05 }); break;
      case 'turret': smp('clash3', { sp, vol: 0.6, rate: 0.7 }); smp('zap', { sp, vol: 0.35, delay: 0.15 }); break;
      case 'wall': smp('stomp', { sp, vol: 0.8 }); smp(['rock1', 'rock3'], { sp, vol: 0.7, delay: 0.04 }); break;
      case 'ring': case 'nova': smp('spell1', { sp, vol: 0.7, rate: 0.75 }); smp('swoosh', { sp, rate: 0.9, vol: 0.4, dur: 0.8 }); break;
      case 'homing': [0, 0.09, 0.18].forEach(d => smp('spell2', { sp, vol: 0.45, rate: 1.1 + d, delay: d })); break;
      case 'beam': smp('zap', { sp, vol: 0.5, rate: 0.7 }); tone('sawtooth', 110, 90, 0.8, 0.07, { sp, a: 0.05 }); noise(0.8, 0.15, 'bandpass', 2200, 1200, { sp, a: 0.05 }); break;
      case 'crit3': smp('ring', { sp, vol: 0.55, rate: 1.3 }); smp('spell2', { sp, vol: 0.4, rate: 1.35 }); break;
      case 'heal': [523, 659, 784].forEach((f, i) => tone('sine', f, 0, 0.3, 0.1, { sp, delay: i * 0.07 })); break;
      case 'shadow': smp('swoosh', { sp, rate: 0.7, vol: 0.55, dur: 0.8 }); smp('spell1', { sp, vol: 0.4, rate: 0.6 }); break;
      case 'charge': smp('swoosh', { sp, rate: 1.0, vol: 0.6, dur: 0.8 }); thump(0.3, { sp }, 90); break;
      case 'leapshot': smp('swoosh', { sp, rate: 1.3, vol: 0.5, dur: 0.6 }); break;
      case 'frost': smp('shatter', { sp, vol: 0.75, rate: 0.9 }); noise(0.5, 0.1, 'highpass', 5000, 0, { sp }); break;
      default: smp(['spell1', 'spell2'], { sp, vol: 0.6 }) || tone('sawtooth', 220, 880, 0.3, 0.12, { sp });
    }
  }

  /* ---------- บรรยากาศป่า (วนต่อเนื่อง ทำรอยต่อให้กลืนด้วยการซ้อนเสียงท้ายเข้าหัว) ---------- */
  let ambWant = false, ambSrc = null, ambG = null, ambF = null, ambBuf = null, ambLoading = false, ambDusk = false;
  function loopable(b) {
    const sr = b.sampleRate, skip = Math.floor(sr * 0.06), X = Math.floor(sr * 1.5), N = b.length - skip, L = N - X;
    const o = ctx.createBuffer(b.numberOfChannels, L, sr);
    for (let c = 0; c < b.numberOfChannels; c++) {
      const s = b.getChannelData(c), d = o.getChannelData(c);
      for (let i = 0; i < L; i++) d[i] = s[i + skip];
      for (let i = 0; i < X; i++) { const t = i / X; d[i] = s[i + skip] * Math.sin(t * Math.PI / 2) + s[L + i + skip] * Math.cos(t * Math.PI / 2); }
    }
    return o;
  }
  function ambStart() {
    if (!ctx || ambSrc) return;
    if (!ambBuf) {
      if (ambLoading) return; ambLoading = true;
      fetch(S.base + 'amb_forest.mp3').then(r => r.arrayBuffer()).then(decode).then(b => { ambBuf = loopable(b); ambLoading = false; if (ambWant) ambStart(); }).catch(() => { ambLoading = false; });
      return;
    }
    ambSrc = ctx.createBufferSource(); ambSrc.buffer = ambBuf; ambSrc.loop = true;
    ambF = ctx.createBiquadFilter(); ambF.type = 'lowpass'; ambF.frequency.value = ambDusk ? 1500 : 12000;
    ambG = ctx.createGain(); ambG.gain.value = 0.0001;
    ambSrc.connect(ambF); ambF.connect(ambG); ambG.connect(out);
    ambSrc.start(ctx.currentTime, Math.random() * 30);
    ambG.gain.setTargetAtTime(ambDusk ? 0.32 : 0.6, ctx.currentTime, 1.2);
  }
  /* on: เปิด/ปิด · dusk: ฉากพลบค่ำ (เบาลง ทุ้มลง) */
  S.ambient = function (on, o) {
    ambWant = !!on; ambDusk = !!(o && o.dusk);
    if (!ctx) return;
    if (!on) { if (ambSrc) { const s = ambSrc; ambG.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); setTimeout(() => { try { s.stop(); } catch (e) { } }, 1600); ambSrc = null; } return; }
    if (ambSrc) { ambF.frequency.setTargetAtTime(ambDusk ? 1500 : 12000, ctx.currentTime, 0.5); ambG.gain.setTargetAtTime(ambDusk ? 0.32 : 0.6, ctx.currentTime, 0.8); return; }
    ambStart();
  };
  return S;
})();

/* ---- primary-arena/20-materials.js ---- */
/* ===== Materials: เชดเดอร์ตัวละครแนวอนิเมะ (แสงเงา 3 ขั้น + แสงขอบ) ย้อมสีเฉพาะผ้า/เกราะ ไม่ย้อมผิว
   วัสดุพิเศษ: โครเมียม ทองคำ โฮโลแกรม ออบซิเดียน คริสตัล · เส้นขอบตัวละครแบบการ์ตูน (inverted hull) ===== */
const Mats = (() => {
  const M = {};
  const FIN = { matte: 0, chrome: 1, gold: 2, holo: 3, obsidian: 4, crystal: 5 };
  M.FIN = FIN;
  M.time = { value: 0 };

  let grad = null;
  M.gradient = function () {
    if (grad) return grad;
    const d = new Uint8Array([172, 172, 172, 255, 216, 216, 216, 255, 244, 244, 244, 255, 255, 255, 255, 255]); // เงาอนิเมะ 2 ชั้น นุ่มกว่าเดิม
    grad = new THREE.DataTexture(d, 4, 1, THREE.RGBAFormat);
    grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.generateMipmaps = false; grad.needsUpdate = true;
    return grad;
  };

  const GLSL_HSV = `
    vec3 ar_rgb2hsv(vec3 c){ vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0); vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
      vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r)); float d = q.x - min(q.w, q.y); float e = 1.0e-10;
      return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x); }
    vec3 ar_hsv2rgb(vec3 c){ vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
  `;

  /* สร้างวัสดุตัวละคร: map = แผ่นสีของ KayKit · opts: dye (hex|''), dyeOn (bool), finish, rim (hex), glow (hex|null) */
  M.hero = function (map, opts) {
    opts = opts || {};
    if (map && !map.userData.arAniso && Engine.renderer) { map.anisotropy = Engine.aniso(); map.userData.arAniso = 1; map.needsUpdate = true; }
    const mat = new THREE.MeshToonMaterial({ map: map || null, gradientMap: M.gradient() });
    if (opts.base) mat.color.copy(opts.base);
    const src = opts.src;
    if (src) { // ความโปร่งของวัสดุต้นฉบับ (ผม ขนตา ไฮไลต์ตา)
      mat.transparent = !!src.transparent; mat.alphaTest = src.alphaTest || 0; mat.depthWrite = src.depthWrite !== false; mat.side = src.side;
      mat.name = src.name;
    }
    const u = {
      uTime: M.time,
      uDye: { value: new THREE.Color(opts.dye || '#ffffff') },
      uDyeOn: { value: opts.dye && opts.dyeOn !== false ? 1 : 0 },
      uFin: { value: FIN[opts.finish] || 0 },
      uRim: { value: new THREE.Color(opts.rim || '#fff0d6') },
      uRimAmt: { value: opts.rimAmt != null ? opts.rimAmt : 0.4 },
      uGlitch: { value: opts.glitch || 0 },
      uHit: { value: 0 },
      uFade: { value: 1 }
    };
    mat.userData.u = u;
    if (opts.finish === 'holo' || opts.finish === 'crystal' || opts.glitch) { mat.transparent = true; mat.depthWrite = true; }
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vArW; uniform float uTime; uniform float uGlitch;')
        .replace('#include <skinning_vertex>', `#include <skinning_vertex>
          if (uGlitch > 0.0) { float band = step(0.93, fract(sin(floor(transformed.y * 9.0 + uTime * 13.0) * 91.7) * 4375.5));
            transformed.x += band * 0.12 * uGlitch * sin(uTime * 60.0); }`)
        .replace('#include <project_vertex>', '#include <project_vertex>\nvArW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vArW; uniform float uTime; uniform vec3 uDye; uniform float uDyeOn; uniform float uFin; uniform vec3 uRim; uniform float uRimAmt; uniform float uGlitch; uniform float uHit; uniform float uFade;' + GLSL_HSV)
        .replace('#include <map_fragment>', `#include <map_fragment>
          if (uDyeOn > 0.5) { // ย้อมทั้งชิ้น (ใช้เฉพาะผ้า/ผม) เก็บความสว่างเดิมไว้ ลายเส้นเข้มยังอยู่
            float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
            vec3 nc = uDye * clamp(l * 1.45, 0.0, 1.25) + vec3(0.04) * l;
            diffuseColor.rgb = mix(diffuseColor.rgb, nc, 0.88);
          }
          if (uFin > 3.5 && uFin < 4.5) diffuseColor.rgb = diffuseColor.rgb * 0.28 + vec3(0.02, 0.0, 0.05);
          if (uFin > 1.5 && uFin < 2.5) { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = vec3(1.0, 0.74, 0.28) * (0.45 + l * 0.9); }
          if (uFin > 0.5 && uFin < 1.5) { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l * 1.1), 0.75); }
          if (uFin > 4.5) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.85, 1.0), 0.42); }`)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
          float fres = pow(1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0), 2.6);
          vec3 col = gl_FragColor.rgb;
          col += uRim * fres * uRimAmt;
          if (uFin > 0.5 && uFin < 2.5) { vec3 r = reflect(-vV, nV); float sky = smoothstep(-0.2, 0.9, r.y);
            vec3 env = mix(vec3(0.05, 0.06, 0.12), vec3(1.2, 1.25, 1.4), sky) + vec3(2.2) * pow(max(0.0, r.y), 24.0);
            if (uFin > 1.5) env *= vec3(1.25, 0.92, 0.45);
            col = mix(col, col * 0.35 + env * 0.75, 0.62); }
          if (uFin > 2.5 && uFin < 3.5) { float scan = 0.55 + 0.45 * sin(vArW.y * 70.0 - uTime * 5.0);
            col = col * 0.35 + vec3(0.2, 0.95, 1.2) * (0.35 + scan * 0.35) + vec3(0.6, 0.3, 1.4) * fres * 1.6;
            gl_FragColor.a = 0.62 + fres * 0.35; }
          if (uFin > 3.5 && uFin < 4.5) { col += vec3(0.7, 0.25, 1.6) * pow(fres, 1.5) * 1.4;
            float sp = step(0.985, fract(sin(dot(floor(vArW * 40.0), vec3(12.9, 78.2, 37.7))) * 43758.5)); col += vec3(1.4, 1.0, 2.0) * sp * (0.5 + 0.5 * sin(uTime * 3.0 + vArW.x * 9.0)); }
          if (uFin > 4.5) { float f2 = fract(dot(nV, vec3(3.1, 2.3, 1.7))); col = col * 0.85 + vec3(0.4, 0.75, 1.2) * fres * 1.1 + vec3(0.3, 0.5, 0.9) * step(0.82, f2) * 0.22;
            gl_FragColor.a = 0.78 + fres * 0.2; }
          if (uGlitch > 0.0) { float sc = step(0.5, fract(vArW.y * 22.0 + uTime * 3.0));
            col = mix(col, vec3(0.75, 0.15, 1.1) * (0.6 + sc * 0.8) + vec3(0.1, 0.9, 1.0) * fres * 2.0, 0.55 * uGlitch);
            gl_FragColor.a = 0.92; }
          col = mix(col, vec3(2.6, 2.4, 2.4), uHit);
          gl_FragColor.rgb = col; gl_FragColor.a *= uFade;`);
    };
    mat.customProgramCacheKey = () => 'arhero' + (mat.transparent ? 't' : 'o') + (mat.alphaTest ? 'a' : '');
    return mat;
  };

  /* เส้นขอบการ์ตูน: วาดด้านหลังของโมเดลที่ดันออกตามแนวตั้งฉากเล็กน้อย */
  M.outline = function (width, color) {
    const mat = new THREE.MeshBasicMaterial({ color: color || 0x0a0a1a, side: THREE.BackSide });
    const u = { uOut: { value: width }, uFade: { value: 1 } };
    mat.userData.u = u;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uOut;')
        .replace('#include <skinning_vertex>', `#include <skinning_vertex>
          #ifdef USE_SKINNING
            transformed += normalize(objectNormal) * uOut;
          #else
            transformed += normalize(normal) * uOut;
          #endif`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFade;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= uFade;');
    };
    mat.customProgramCacheKey = () => 'arout';
    return mat;
  };

  /* วัสดุเรืองแสง (ใช้กับ VFX/ของประดับ) สีเกิน 1 ทำให้ bloom ทำงาน */
  M.glow = function (hex, intensity, opts) {
    const c = new THREE.Color(hex).multiplyScalar(intensity || 3);
    return new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }, opts || {}));
  };

  /* ไล่สีพื้นผิวอาวุธตามระดับตีบวก: ขอบเรืองสีประจำระดับ */
  M.weapon = function (color, glowHex, level, finish) {
    const fin = finish && finish !== 'matte' ? finish : (level >= 3 ? 'gold' : level >= 1 ? 'chrome' : 'matte');
    return M.hero(null, { base: new THREE.Color(color), finish: fin, rim: glowHex, rimAmt: 0.35 + level * 0.3 });
  };
  return M;
})();

/* ---- primary-arena/30-models.js ---- */
/* ===== Models: ฮีโร่ตัวจิ๋วประกอบชิ้นส่วน (Grab3D Character Mixer สไตล์ Cozy, CC0) + ท่าทาง Quaternius UAL (CC0)
   - ชิ้นส่วนทุกชิ้นเป็นไฟล์ GLB แยก ผูกกับโครงกระดูกร่วม 19 ชิ้น จึงผสมชุดข้ามเซ็ตได้ (ชุดแฟชั่น)
   - "เซ็ต" ใน Catalog.chars = ชุดแฟชั่น 1 ชุด บอกว่าแต่ละช่อง (base hair hat top bottom shoes back acc) ใช้ชิ้นไหน สีอะไร
   - look = { base, hair, hat, top, bottom, shoes, back, acc : รหัสเซ็ต | 'none', dye, finish, weapon, offhand, aura, trail }
   - สีของชิ้นส่วนกำหนดตามชื่อวัสดุ: skin hair eyes primary secondary accent metal
   - ท่าทางของหุ่น UAL แปลงลงโครงนี้ครั้งเดียวตอนโหลด (เทียบท่าอ้างอิงของสองโครงในพิกัดโลก + ปรับแนวแขนขา) ===== */
const Models = (() => {
  const Mo = {};
  const SCALE = 1.35;                 // ขยายตัวจิ๋วให้สูงพอดีกับฉากและอาวุธ
  const SLOTS = ['base', 'hair', 'hat', 'top', 'bottom', 'shoes', 'back', 'acc'];
  const OPTIONAL = ['hat', 'back', 'acc'];
  Mo.SLOTS = SLOTS;
  const parts = {};      // ไฟล์ › [{geo, skinNames, inverses, bindMatrix, mat:{name,color}, morph}]
  const loading = {};
  let clips = {};
  const footLift = {};
  let manifest = null, meta = {}, skelScene = null;
  let baseUrl = 'assets/';
  let sockLocal = null;  // ตำแหน่ง+มุมจุดจับอาวุธในมือ (คำนวณจากท่าอ้างอิงตอนโหลด)
  Mo.ready = false;

  const loader = () => new THREE.GLTFLoader();
  async function loadGlb(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('โหลดไฟล์ ' + url.split('/').pop() + ' ไม่สำเร็จ');
    const ab = await res.arrayBuffer();
    return await new Promise((ok, bad) => loader().parse(ab, '', ok, bad));
  }
  const setOf = (id) => (Catalog.chars || []).find(c => c.id === id);
  const G3 = () => baseUrl + 'grab3d/';

  /* ไฟล์ของชิ้นส่วน (ผมมีรุ่นสั้นไว้ใส่คู่กับหมวก) */
  function fileOf(partId, variant) {
    const m = meta[partId]; if (!m) return null;
    return (variant && m.variants && m.variants[variant]) ? m.variants[variant].file : m.file;
  }
  function loadPart(file) {
    if (parts[file]) return Promise.resolve(parts[file]);
    if (!loading[file]) loading[file] = loadGlb(G3() + file).then(g => {
      const list = [];
      g.scene.updateMatrixWorld(true);
      g.scene.traverse(o => {
        if (!o.isSkinnedMesh) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        list.push({ geo: o.geometry, skinNames: o.skeleton.bones.map(b => b.name), inverses: o.skeleton.boneInverses, bindMatrix: o.bindMatrix.clone(),
          mat: { name: mats[0].name || '', color: mats[0].color ? mats[0].color.clone() : new THREE.Color(1, 1, 1) },
          morphDict: o.morphTargetDictionary || null, pos: o.position.clone(), quat: o.quaternion.clone(), scl: o.scale.clone() });
      });
      parts[file] = list; return list;
    }).catch(e => { console.warn('โหลดชิ้นส่วนไม่ได้', file, e); parts[file] = []; return parts[file]; });
    return loading[file];
  }
  /* ชิ้นส่วนทั้งหมดของเซ็ต (ทุกช่อง + ผมรุ่นสั้น) */
  function filesOfSet(id) {
    const s = setOf(id); if (!s) return [];
    const out = [];
    const g = s.g || {};
    [g.body, g.head].forEach(p => { const f = fileOf(p); if (f) out.push(f); });
    SLOTS.forEach(sl => { const d = g[sl]; if (!d || sl === 'base') return; const f = fileOf(d.part); if (f) out.push(f); if (sl === 'hair') { const f2 = fileOf(d.part, 'short'); if (f2 && f2 !== f) out.push(f2); } });
    return out;
  }

  /* โหลดเริ่มต้น: รายการชิ้นส่วน + โครงกระดูก + ท่าทาง + เซ็ตเริ่มต้น */
  Mo.load = async function (base, onProgress) {
    baseUrl = base;
    let done = 0; const tick = () => { done++; onProgress && onProgress(Math.min(1, done / 5)); };
    manifest = await (await fetch(G3() + 'manifest.json')).json();
    const st = manifest.styles[0]; st.parts.forEach(p => { meta[p.id] = p; });
    const [sk, a1, a2] = await Promise.all([loadGlb(G3() + st.skeleton).then(g => (tick(), g)), loadGlb(base + 'anim/ual1.glb').then(g => (tick(), g)), loadGlb(base + 'anim/ual2.glb').then(g => (tick(), g)),
      Weapons.load(base)]);
    skelScene = sk.scene; skelScene.updateMatrixWorld(true);
    retargetAll([a1, a2]); tick();
    await Mo.need([(Catalog.chars[0] || {}).id]); tick();
    Mo.ready = true;
  };
  Mo.manifest = () => { const o = {}; (Catalog.chars || []).forEach(c => { o[c.id] = c; }); return o; };
  Mo.partMeta = (id) => meta[id];
  Mo.thumb = (setId, slot) => {
    const s = setOf(setId); if (!s) return '';
    const g = s.g || {}; const pid = slot === 'base' ? g.head : (g[slot] && g[slot].part);
    return pid ? G3() + 'cozy/thumbs/' + pid + '.webp' : '';
  };

  /* โหลดชิ้นส่วนของเซ็ตตามรายการ id */
  Mo.need = function (ids) {
    const files = new Set();
    [...new Set(ids)].forEach(id => filesOfSet(id).forEach(f => files.add(f)));
    return Promise.all([...files].map(loadPart));
  };
  Mo.has = (id) => filesOfSet(id).every(f => parts[f]);
  Mo.lookIds = function (look) {
    const l = normLook(look);
    return SLOTS.map(s => l[s]).filter(x => x && x !== 'none');
  };

  /* ---------- แปลงท่าทาง UAL › โครง Grab3D ---------- */
  const MAP = { pelvis: 'hips', spine_01: 'spine', spine_03: 'chest', neck_01: 'neck', Head: 'head' };
  ['l', 'r'].forEach(x => { const X = x.toUpperCase(); Object.assign(MAP, { ['clavicle_' + x]: 'shoulder' + X, ['upperarm_' + x]: 'upperArm' + X, ['lowerarm_' + x]: 'lowerArm' + X, ['hand_' + x]: 'hand' + X, ['thigh_' + x]: 'upperLeg' + X, ['calf_' + x]: 'lowerLeg' + X, ['foot_' + x]: 'foot' + X }); });
  /* กระดูกที่ต้องหมุนปรับแนว (ท่าอ้างอิงของสองโครงต่างกัน: UAL กางแขนตรง ตัวจิ๋วแขนเฉียงลง) · มือใช้ค่าปรับของปลายแขน */
  const SCHILD = { upperarm_l: 'lowerarm_l', lowerarm_l: 'hand_l', upperarm_r: 'lowerarm_r', lowerarm_r: 'hand_r', thigh_l: 'calf_l', calf_l: 'foot_l', thigh_r: 'calf_r', calf_r: 'foot_r', clavicle_l: 'upperarm_l', clavicle_r: 'upperarm_r' };
  const DCOPY = { hand_l: 'lowerarm_l', hand_r: 'lowerarm_r' };
  function retargetAll(anims) {
    const tScene = skelScene;
    const tB = {}; tScene.traverse(o => { if (o.isBone) tB[o.name] = o; });
    const inv = {}; Object.keys(MAP).forEach(k => { inv[MAP[k]] = k; });
    const order = []; (function walk(o) { if (o.isBone) order.push(o); o.children.forEach(walk); })(tScene);
    const tRefW = {}; order.forEach(b => { tRefW[b.name] = b.getWorldQuaternion(new THREE.Quaternion()); });
    const wp = (o) => o.getWorldPosition(new THREE.Vector3());
    const tHips = tB.hips, tHipsRestPos = tHips.position.clone(), tHipsH = wp(tHips).y;
    const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion(), tmpV = new THREE.Vector3();
    /* กันมือและศอกจมลำตัว: ตัวจิ๋วลำตัวอ้วนกว่าหุ่นต้นทาง ท่าที่แขนแนบตัวหรือไพล่หลังจะทำให้มือและอาวุธทะลุอก
       จึงหมุนต้นแขนออกจนมือพ้นทรงรีของลำตัว (คิดในแกนของลำตัว ณ เฟรมนั้น) */
    const rest = order.map(b => [b, b.quaternion.clone()]);
    const spRestInv = tB.spine ? tRefW.spine.clone().invert() : null;
    const RX = 0.228, RZ = 0.235, Y0 = -0.16, Y1 = 0.17;
    function armClear(qs, i) {
      if (!tB.spine) return;
      ['L', 'R'].forEach(S => {
        const ua = tB['upperArm' + S], la = tB['lowerArm' + S], hd = tB['hand' + S]; if (!ua || !la || !hd || !qs[ua.name]) return;
        const side = S === 'L' ? 1 : -1; let moved = false;
        for (let k = 0; k < 8; k++) {
          tScene.updateMatrixWorld(true);
          const bodyQ = tB.spine.getWorldQuaternion(new THREE.Quaternion()).multiply(spRestInv), bodyI = bodyQ.clone().invert(), org = wp(tB.spine);
          let worst = null;
          [[hd, 1], [la, 0.68]].forEach(([b, sc]) => {
            const q = wp(b).sub(org).applyQuaternion(bodyI); if (q.y < Y0 || q.y > Y1) return;
            const e = Math.hypot(q.x / (RX * sc), q.z / (RZ * sc)); if (e < 1 && (!worst || e < worst.e)) worst = { e, q, sc, b };
          });
          if (!worst) break;
          const gdir = new THREE.Vector3(worst.q.x / (RX * RX), 0, worst.q.z / (RZ * RZ)); if (gdir.lengthSq() < 1e-6) gdir.set(side, 0, 0);
          gdir.normalize(); gdir.x += side * 0.7; gdir.normalize().applyQuaternion(bodyQ);
          const arm = wp(worst.b).sub(wp(ua)), len = Math.max(0.05, arm.length());
          const axis = arm.cross(gdir); if (axis.lengthSq() < 1e-8) break; axis.normalize();
          const ang = Math.min(0.3, ((1 - worst.e) * Math.min(RX, RZ) * worst.sc + 0.004) / len);
          const wq = ua.getWorldQuaternion(new THREE.Quaternion()).premultiply(new THREE.Quaternion().setFromAxisAngle(axis, ang));
          ua.quaternion.copy(ua.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(wq)); moved = true;
        }
        if (moved) ua.quaternion.toArray(qs[ua.name], i * 4);
      });
    }
    anims.forEach((g, gi) => {
      const src = g.scene; const sB = {}; src.traverse(o => { sB[o.name] = o; });
      const mixer = new THREE.AnimationMixer(src);
      const refClip = g.animations.find(c => c.name === 'A_TPose') || g.animations[0];
      const ref = mixer.clipAction(refClip); ref.play(); mixer.setTime(0); src.updateMatrixWorld(true);
      const sRefW = {}; Object.keys(MAP).forEach(k => { if (sB[k]) sRefW[k] = sB[k].getWorldQuaternion(new THREE.Quaternion()); });
      const D = {};
      Object.keys(SCHILD).forEach(k => {
        const tn = MAP[k], tc = MAP[SCHILD[k]]; if (!sB[k] || !sB[SCHILD[k]] || !tB[tn] || !tB[tc]) return;
        const sd = wp(sB[SCHILD[k]]).sub(wp(sB[k])).normalize(), td = wp(tB[tc]).sub(wp(tB[tn])).normalize();
        D[k] = new THREE.Quaternion().setFromUnitVectors(td, sd);
      });
      Object.keys(DCOPY).forEach(k => { if (D[DCOPY[k]]) D[k] = D[DCOPY[k]]; });
      /* จุดจับอาวุธ: ในท่าอ้างอิง (กางแขน) ใบอาวุธ (+Y) ชี้ไปข้างหน้าตัวละคร สันขึ้นฟ้า เหมือนเอนจินต้นทาง */
      if (!sockLocal && D.hand_r && D.hand_l) {
        sockLocal = {};
        const want = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)));
        [['r', 'hand_r', -1], ['l', 'hand_l', 1]].forEach(([side, sn, sx]) => {
          const hq = D[sn].clone().multiply(tRefW[MAP[sn]]), hi = hq.clone().invert();
          sockLocal[side] = { q: hi.clone().multiply(want), p: new THREE.Vector3(sx * 0.052, -0.006, 0.004).applyQuaternion(hi) };
        });
      }
      const sHipsRef = wp(sB.pelvis);
      const scale = tHipsH / Math.max(0.01, sHipsRef.y);
      const sFeet = ['foot_l', 'ball_l', 'foot_r', 'ball_r'].filter(n => sB[n]);
      const sFeetRest = sFeet.map(n => wp(sB[n]).y);
      ref.stop();
      g.animations.forEach(clip => {
        if (clip.name === 'A_TPose') return;
        const act = mixer.clipAction(clip); act.play();
        const fps = 30, n = Math.max(2, Math.ceil(clip.duration * fps) + 1);
        const times = new Float32Array(n), qs = {}, hp = new Float32Array(n * 3), fh = new Float32Array(n);
        order.forEach(b => { if (inv[b.name] && sB[inv[b.name]]) qs[b.name] = new Float32Array(n * 4); });
        const curW = {};
        for (let i = 0; i < n; i++) {
          const t = Math.min(clip.duration, i / fps); times[i] = t;
          mixer.setTime(t); src.updateMatrixWorld(true);
          order.forEach(b => {
            const pW = b.parent && curW[b.parent.name] ? curW[b.parent.name] : (b.parent ? b.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion());
            const sn = inv[b.name];
            let w;
            if (sn && sB[sn] && qs[b.name]) {
              sB[sn].getWorldQuaternion(tmpQ);
              w = tmpQ.clone().multiply(tmpQ2.copy(sRefW[sn]).invert());
              if (D[sn]) w.multiply(D[sn]);
              w.multiply(tRefW[b.name]);
              pW.clone().invert().multiply(w).toArray(qs[b.name], i * 4);
            } else w = pW.clone().multiply(b.quaternion);
            curW[b.name] = w;
          });
          const p = wp(sB.pelvis);
          hp[i * 3] = tHipsRestPos.x; hp[i * 3 + 1] = tHipsRestPos.y + (p.y - sHipsRef.y) * scale; hp[i * 3 + 2] = tHipsRestPos.z;
          order.forEach(b => { if (qs[b.name]) b.quaternion.fromArray(qs[b.name], i * 4); });
          tHips.position.set(hp[i * 3], hp[i * 3 + 1], hp[i * 3 + 2]);
          armClear(qs, i);
          let lift = Infinity;
          sFeet.forEach((nm, k) => { lift = Math.min(lift, sB[nm].getWorldPosition(tmpV).y - sFeetRest[k]); });
          fh[i] = sFeet.length ? Math.max(0, lift) / Math.max(0.01, sHipsRef.y) : 0;
        }
        footLift[clip.name] = fh;
        const tracks = [new THREE.VectorKeyframeTrack('hips.position', times, hp)];
        Object.keys(qs).forEach(nm => tracks.push(new THREE.QuaternionKeyframeTrack(nm + '.quaternion', times, qs[nm])));
        clips[clip.name] = new THREE.AnimationClip(clip.name, clip.duration, tracks);
        act.stop();
      });
      mixer.stopAllAction();
    });
    rest.forEach(([b, q]) => b.quaternion.copy(q)); tHips.position.copy(tHipsRestPos); tScene.updateMatrixWorld(true);
  }
  Mo.clips = () => clips;

  /* ---------- ชุดแต่งตัว ---------- */
  function normLook(l) {
    l = JSON.parse(JSON.stringify(l || {}));
    const ch = Catalog.chars || [];
    const has = (id, slot) => { const c = setOf(id); return !!(c && c.parts.includes(slot)); };
    if (!setOf(l.base)) l.base = ch[0].id;
    const b = setOf(l.base);
    ['hair', 'top', 'shoes'].forEach(s => { if (!has(l[s], s)) l[s] = has(l.base, s) ? l.base : (ch.find(c => c.parts.includes(s)) || b).id; });
    OPTIONAL.forEach(s => { if (l[s] !== 'none' && !has(l[s], s)) l[s] = l[s] == null && has(l.base, s) ? l.base : 'none'; });
    // ชุดยาว (เซ็ตที่ไม่มีท่อนล่าง) ใส่ท่อนล่างไม่ได้
    const top = setOf(l.top);
    if (top && top.dress) l.bottom = 'none';
    else if (!has(l.bottom, 'bottom')) l.bottom = has(l.base, 'bottom') ? l.base : (ch.find(c => c.parts.includes('bottom')) || b).id;
    l.dye = l.dye || {};
    l.finish = l.finish || 'matte';
    l.weapon = (Catalog.weapons.find(w => w.id === l.weapon) || Catalog.weapons[0]).id;
    l.offhand = (Catalog.offhands.find(o => o.id === l.offhand) || Catalog.offhands[0]).id;
    {
      const oh = Catalog.offhands.find(o => o.id === l.offhand); let wp = Catalog.weapons.find(w => w.id === l.weapon);
      if (oh && oh.dual) { if (wp.hand !== 'both') { const tw = Catalog.weapons.find(w => w.style === 'dual'); if (tw) { l.weapon = tw.id; wp = tw; } } l.offhand = 'none'; }
      if (wp.hand === 'both') l.offhand = 'none';
    }
    l.aura = l.aura || 'none';
    l.trail = l.trail || (Catalog.trails[0] || {}).id;
    return l;
  }
  Mo.normLook = normLook;
  /* ชุดเต็มของเซ็ต (ตอนสร้างฮีโร่/เปลี่ยนตัวละคร) */
  Mo.fullSet = function (id, keep) {
    const c = setOf(id) || Catalog.chars[0]; const l = Object.assign({}, keep || {}, { base: c.id });
    SLOTS.forEach(s => { if (s !== 'base') l[s] = c.parts.includes(s) ? c.id : 'none'; });
    l.dye = {};
    return normLook(l);
  };

  function dyeHex(id) { const d = Catalog.dyes.find(x => x.id === id); return d ? d.hex : ''; }
  const METAL_GOLD = (c) => c.r > c.b * 1.35; // โลหะสีทอง (แดงมากกว่าน้ำเงินชัดเจน)

  /* look · opts: {outline, glitch, forge, rim, scale} · ต้องเรียก Models.need(Models.lookIds(look)) ก่อน */
  Mo.buildHero = function (look, opts) {
    opts = opts || {};
    look = normLook(look);
    const B = setOf(look.base), bg = B.g || {};
    const base = skelScene.clone(true);
    base.scale.setScalar(SCALE);
    const bones = {};
    base.traverse(o => { if (o.isBone) bones[o.name] = o; });
    const hero = { root: new THREE.Group(), base, bones, meshes: [], mats: [], outlines: [], look, sockets: {}, springs: [], spring: null, face: null };
    const holder = new THREE.Group(); base.add(holder);

    // ชิ้นส่วนที่จะใส่ + กติกาซ่อน (หมวกเกราะซ่อนผมและหนวด หมวกอื่นใช้ผมรุ่นสั้น)
    const wear = []; // {slot, part, colors, set}
    wear.push({ slot: 'body', part: bg.body, colors: bg.bodyColors || {}, set: B });
    wear.push({ slot: 'head', part: bg.head, colors: {}, set: B });
    SLOTS.forEach(sl => {
      if (sl === 'base' || !look[sl] || look[sl] === 'none') return;
      const c = setOf(look[sl]), d = c && c.g && c.g[sl]; if (!d) return;
      wear.push({ slot: sl, part: d.part, colors: d.colors || {}, set: c, hairColor: d.color });
    });
    const hide = new Set(), hideTags = new Set(); let hairVar = null;
    wear.forEach(w => { const m = meta[w.part]; if (!m) return; (m.hides || []).forEach(x => hide.add(x)); (m.hidesTags || []).forEach(x => hideTags.add(x)); if (m.hairVariant) hairVar = m.hairVariant; });
    const hairW = wear.find(w => w.slot === 'hair');
    const C = { skin: bg.skin || '#F8CFB2', eyes: bg.eyes || '#3B2A24', hair: (look.dye.hair && dyeHex(look.dye.hair)) || (hairW && hairW.hairColor) || '#6B4431' };
    const fit = bg.fit && bg.fit !== 'classic' ? bg.fit : null;
    const CLOTH = { top: 1, bottom: 1, shoes: 1, hat: 1, back: 1 };

    wear.forEach(w => {
      const m = meta[w.part]; if (!m) return;
      const mslot = m.slot; // ช่องของ Grab3D (face = ของแต่งหน้า ตรงกับช่อง acc ของเกม)
      if (hide.has(mslot)) return;
      if ((m.tags || []).some(t => hideTags.has(t))) return;
      const file = fileOf(w.part, w.slot === 'hair' ? hairVar : null);
      const list = parts[file]; if (!list) { console.warn('ยังไม่ได้โหลดชิ้นส่วน', file); return; }
      const dye = CLOTH[w.slot] && look.dye[w.slot] ? dyeHex(look.dye[w.slot]) : '';
      list.forEach(src => {
        const n = src.mat.name;
        let hex = null;
        if (n === 'skin' || n === 'hair' || n === 'eyes') hex = C[n];
        else hex = (n === 'primary' && dye) || w.colors[n] || (m.defaultColors || {})[n] || null;
        const col = hex ? new THREE.Color(hex) : src.mat.color.clone();
        const isMetal = n === 'metal', isSkin = n === 'skin' || n === 'eyes' || /^fix_/.test(n);
        const fin = isMetal ? (METAL_GOLD(col) ? 'gold' : 'matte') : (CLOTH[w.slot] && !isSkin ? look.finish : 'matte');
        if (isMetal && fin === 'matte') col.multiplyScalar(0.86);
        const mat = Mats.hero(null, { finish: fin, glitch: opts.glitch, rim: opts.rim, rimAmt: isSkin ? 0.1 : (isMetal ? 0.6 : 0.22), base: col });
        mat.name = n;
        const sk = new THREE.Skeleton(src.skinNames.map(nm => bones[nm] || bones.hips), src.inverses);
        const mesh = new THREE.SkinnedMesh(src.geo, mat);
        if (src.morphDict) { mesh.morphTargetDictionary = src.morphDict; mesh.morphTargetInfluences = new Array(Object.keys(src.morphDict).length).fill(0); if (fit && fit in src.morphDict) mesh.morphTargetInfluences[src.morphDict[fit]] = 1; }
        mesh.position.copy(src.pos); mesh.quaternion.copy(src.quat); mesh.scale.copy(src.scl);
        mesh.bind(sk, src.bindMatrix);
        mesh.name = w.slot + ':' + n; mesh.castShadow = true; mesh.frustumCulled = false;
        holder.add(mesh); hero.meshes.push(mesh); hero.mats.push(mat);
        /* ชิ้นแปะบนหน้า (ตา คิ้ว ปาก แก้ม) ไม่ใส่เส้นขอบ: เส้นขอบดำจะบวมออกนอกดวงตาและทำให้ตาดำดูเบี้ยว */
        if (opts.outline !== false && !(w.slot === 'head' && n !== 'skin')) {
          const om = Mats.outline(opts.outlineW || 0.0036, opts.outlineC);
          const o = new THREE.SkinnedMesh(src.geo, om);
          if (src.morphDict) { o.morphTargetDictionary = src.morphDict; o.morphTargetInfluences = mesh.morphTargetInfluences; }
          o.position.copy(mesh.position); o.quaternion.copy(mesh.quaternion); o.scale.copy(mesh.scale);
          o.bind(sk, src.bindMatrix); o.frustumCulled = false; holder.add(o); hero.outlines.push(o);
        }
      });
    });

    // ชื่อกระดูกแบบเอนจินเดิม (โค้ดบางจุดยังอ้างชื่อเหล่านี้)
    bones.J_Bip_L_Hand = bones.handL; bones.J_Bip_R_Hand = bones.handR; bones.J_Bip_C_Head = bones.head; bones.J_Bip_C_Hips = bones.hips; bones.J_Bip_C_Chest = bones.chest;

    // อาวุธ
    const forge = opts.forge || 0;
    const wp = Catalog.weapons.find(w => w.id === look.weapon) || Catalog.weapons[0];
    let oh = Catalog.offhands.find(o => o.id === look.offhand) || Catalog.offhands[0];
    if (wp.hand === 'both') oh = Catalog.offhands[0];
    hero.weapon = wp; hero.offhand = oh;
    hero.style = wp.style;
    const mkSock = (side) => {
      const s = new THREE.Object3D(); s.name = 'sock_' + side;
      const hb = side === 'r' ? bones.handR : bones.handL, sl = sockLocal && sockLocal[side];
      if (sl) { s.position.copy(sl.p); s.quaternion.copy(sl.q); }
      s.scale.setScalar(1 / SCALE); // อาวุธขนาดจริงเท่าเอนจินเดิม ไม่ขยายตามตัว
      hb.add(s); return s;
    };
    hero.sockets.r = mkSock('r'); hero.sockets.l = mkSock('l');
    hero.sockets.head = bones.head; hero.sockets.chest = bones.chest;
    hero.weaponMeshes = [];
    const wm = Weapons.build(wp.id, forge, look.finish, Object.assign({}, opts, { rig: false }));
    hero.wpSide = wp.style === 'magic' || (wm && wm.bow) ? 'l' : 'r';
    if (wm) { hero.sockets[hero.wpSide].add(wm.obj); hero.weaponMeshes.push(wm.obj); hero.mats.push(...wm.mats); hero.outlines.push(...wm.outlines); hero.tip = wm.tip; }
    hero.staff = wm && wp.style === 'magic' ? wm.obj : null;
    if (wp.twin) { const tm = Weapons.build(wp.id, forge, look.finish, opts); if (tm) { hero.sockets.l.add(tm.obj); hero.weaponMeshes.push(tm.obj); hero.mats.push(...tm.mats); hero.outlines.push(...tm.outlines); } }
    if (oh.id !== 'none') {
      const om = Weapons.build(oh.id, forge, look.finish, opts, true);
      if (om) { hero.sockets.l.add(om.obj); hero.weaponMeshes.push(om.obj); hero.mats.push(...om.mats); hero.outlines.push(...om.outlines); }
    }
    hero.root.add(base);
    hero.root.scale.setScalar(opts.scale || 1);
    hero.height = 1.42;

    /* ตรึงเท้าแตะพื้น: ท่าทางมาจากหุ่นขายาว ตัวจิ๋วขาสั้น จึงเลื่อนสะโพกให้เท้าข้างที่ต่ำสุดลอยเท่าท่าต้นฉบับ */
    const hipsB = bones.hips, feetB = [bones.footL, bones.footR].filter(Boolean);
    const invB = new THREE.Matrix4(), gv = new THREE.Vector3();
    base.updateMatrixWorld(true); invB.copy(base.matrixWorld).invert();
    const feetRest = feetB.map(b => gv.setFromMatrixPosition(b.matrixWorld).applyMatrix4(invB).y);
    const hipH = gv.setFromMatrixPosition(hipsB.matrixWorld).applyMatrix4(invB).y;
    const ground = () => {
      let s = 0, ws = 0;
      for (const k in hero.actions) {
        const a = hero.actions[k], fl = footLift[k];
        if (!fl || !a.enabled || !hero.mixer._isActiveAction(a)) continue;
        const w = a.getEffectiveWeight(); if (w < 1e-3) continue;
        const f = Math.min(fl.length - 1, Math.max(0, a.time * 30)), i0 = Math.floor(f), i1 = Math.min(fl.length - 1, i0 + 1);
        s += w * (fl[i0] + (fl[i1] - fl[i0]) * (f - i0)); ws += w;
      }
      if (ws < 1e-3) return;
      base.updateMatrixWorld(true); invB.copy(base.matrixWorld).invert();
      let lift = Infinity;
      feetB.forEach((b, k) => { lift = Math.min(lift, gv.setFromMatrixPosition(b.matrixWorld).applyMatrix4(invB).y - feetRest[k]); });
      hipsB.position.y += (s / ws) * hipH - lift;
    };

    // ท่าทาง
    hero.mixer = new THREE.AnimationMixer(base);
    hero.actions = {};
    hero.play = (name, o) => playAnim(hero, name, o || {});
    /* ท่าครึ่งบน (ยิงขณะเดิน / ยกโล่ขณะเดิน) + บิดเอวหันไปหาเป้า (hero.twist เรเดียน) */
    const upMixer = new THREE.AnimationMixer(base);
    const upBones = []; base.traverse(o => { if (o.isBone && UPPER_BONE.test(o.name)) upBones.push(o); });
    const upSave = upBones.map(() => new THREE.Quaternion());
    const spineB = [bones.spine, bones.chest].filter(Boolean);
    const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), WUP = new THREE.Vector3(0, 1, 0);
    let up = null, twistV = 0;
    hero.twist = 0;
    hero.upper = (name, o) => {
      o = o || {}; const c = upperClip(name); if (!c) return;
      const a = upMixer.clipAction(c);
      if (up && up.a !== a) up.a.stop();
      a.reset(); a.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1); a.clampWhenFinished = true;
      a.timeScale = o.speed || 1; a.enabled = true; a.setEffectiveWeight(1); a.play();
      up = { a, name, w: up ? up.w : 0, on: true, fin: o.fade || 0.07, fout: 0.15 };
    };
    hero.upperOff = (fade) => { if (up) { up.on = false; up.fout = fade || 0.15; } };
    hero.upperName = () => (up && up.on ? up.name : null);
    const applyUpper = (dt) => {
      if (up) {
        up.w = up.on ? Math.min(1, up.w + dt / up.fin) : Math.max(0, up.w - dt / up.fout);
        if (up.w <= 0 && !up.on) { up.a.stop(); up = null; }
        else {
          upBones.forEach((b, i) => upSave[i].copy(b.quaternion));
          upMixer.update(dt);
          if (up.w < 1) upBones.forEach((b, i) => { qA.copy(b.quaternion); b.quaternion.copy(upSave[i]).slerp(qA, up.w); });
        }
      }
      twistV += (hero.twist - twistV) * Math.min(1, dt * 14);
      if (Math.abs(twistV) > 0.004 && spineB.length) {
        const per = twistV / spineB.length;
        spineB.forEach(b => {
          b.parent.getWorldQuaternion(qA);
          qB.setFromAxisAngle(WUP, per);
          b.quaternion.premultiply(qB.premultiply(qA.clone().invert()).multiply(qA));
        });
      }
    };
    hero.setExpr = () => { };
    hero.rigSnap = () => { };
    /* คทาตั้งตรงในมือเสมอ: หมุนคทารอบจุดจับให้หัวคทาชี้ขึ้นฟ้า เอนไปข้างหน้าเล็กน้อย */
    const _sq = new THREE.Quaternion(), _sd = new THREE.Vector3(), _sf = new THREE.Vector3(), _st = new THREE.Vector3(), _sy = new THREE.Vector3(0, 1, 0);
    function holdStaff() {
      const st = hero.staff; if (!st || !st.parent) return;
      st.parent.getWorldQuaternion(_sq);
      _st.set(0, 1, 0).applyQuaternion(_sq);
      hero.root.getWorldDirection(_sf); _sf.y = 0; if (_sf.lengthSq() > 1e-6) _sf.normalize();
      _sd.set(0, 1, 0).addScaledVector(_sf, 0.18).addScaledVector(_st, 0.3).normalize();
      _sd.applyQuaternion(_sq.invert());
      st.quaternion.setFromUnitVectors(_sy, _sd);
      st.updateMatrixWorld(true);
    }
    hero.update = (dt) => {
      hero.mixer.update(dt);
      ground();
      applyUpper(dt);
      hero.weaponMeshes.forEach(w => Weapons.tick(w, Engine.clock.t));
      base.updateMatrixWorld(true);
      holdStaff();
    };
    hero.setHit = (v) => hero.mats.forEach(m => m.userData.u && (m.userData.u.uHit.value = v));
    hero.setFade = (v) => { hero.mats.forEach(m => { m.transparent = true; m.userData.u && (m.userData.u.uFade.value = v); }); hero.outlines.forEach(o => { o.material.transparent = true; o.material.userData.u.uFade.value = v; }); };
    hero.dispose = () => { hero.mats.forEach(m => m.dispose()); hero.outlines.forEach(o => o.material.dispose()); };
    hero.play(idleFor(hero.style), { loop: true });
    return hero;
  };

  const IDLE = { blade: 'Sword_Idle', great: 'Sword_Idle', dual: 'Sword_Idle', magic: 'Spell_Simple_Idle_Loop', ranged: 'Idle_Loop', fist: 'Idle_Loop' };
  function idleFor(style) { return IDLE[style] || 'Idle_Loop'; }
  Mo.idleFor = idleFor;

  function playAnim(hero, name, o) {
    const clip = clips[name]; if (!clip) return null;
    if (o.loop && clip.duration < 1e-3) o = Object.assign({}, o, { loop: false });
    let a = hero.actions[name];
    if (!a) { a = hero.mixer.clipAction(clip); hero.actions[name] = a; }
    const prev = hero.cur;
    if (prev === a && !o.restart) { if (o.speed != null) a.timeScale = o.speed; return a; }
    a.reset();
    a.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1);
    a.clampWhenFinished = !o.loop;
    a.timeScale = o.speed || 1;
    a.enabled = true; a.setEffectiveWeight(1);
    if (prev && prev !== a) { a.crossFadeFrom(prev, o.fade != null ? o.fade : 0.16, false); }
    a.play();
    hero.cur = a; hero.curName = name;
    return a;
  }
  Mo.clipDur = (n) => clips[n] ? clips[n].duration : 0.6;
  /* ท่าเฉพาะครึ่งบน: ตัดแทร็กให้เหลือกระดูกเอว อก คอ หัว แขน มือ */
  const UPPER_BONE = /^(spine|chest|neck|head|(shoulder|upperArm|lowerArm|hand)[LR])$/;
  const upClips = {};
  function upperClip(name) {
    if (upClips[name]) return upClips[name];
    const c = clips[name]; if (!c) return null;
    return (upClips[name] = new THREE.AnimationClip(name + '__up', c.duration, c.tracks.filter(t => /\.quaternion$/.test(t.name) && UPPER_BONE.test(t.name.replace(/\.quaternion$/, '')))));
  }
  return Mo;
})();

/* ---- primary-arena/32-monsters.js ---- */
/* ===== Monsters: โมเดลมอนสเตอร์สำหรับโหมดล่าบอส (Quaternius Ultimate Monsters / Animated Animals · CC0)
   แต่ละไฟล์มีท่าทางของตัวเอง ไม่ต้องแปลงโครง · ใช้วัสดุการ์ตูนชุดเดียวกับฮีโร่ + เส้นขอบ
   คืนวัตถุหน้าตาเหมือนฮีโร่ (root, play, update, setHit, setFade, dispose ...) ให้ระบบต่อสู้เรียกได้เหมือนกัน ===== */
const Monsters = (() => {
  const M = {};
  const cache = {}, loading = {};
  M.base = 'assets/';
  /* ชื่อท่าในไฟล์ › ชื่อกลางที่โหมดล่าใช้ · h = ความสูงในเกม (เมตร) · tint = ย้อมสีตามชื่อวัสดุ */
  const CA = (n) => 'CharacterArmature|' + n;
  const UP = new THREE.Vector3(0, 1, 0);
  M.DEFS = {
    wolf: { file: 'Wolf', h: 2.4, rim: '#cfe2ff',
      clips: { idle: 'Idle', idle2: 'Idle_2', walk: 'Walk', run: 'Gallop', hit: 'Idle_HitReact_Left', hit2: 'Idle_HitReact_Right', death: 'Death', bite: 'Attack' },
      tint: { Main: '#4f5f86', Main_Light: '#c9d6f0', Nose: '#1d2233' } },
    bull: { file: 'Bull', h: 2.55, rim: '#ffd9a8',
      clips: { idle: 'Idle', idle2: 'Idle_2', walk: 'Walk', run: 'Gallop', hit: 'Idle_HitReact_Left', hit2: 'Idle_HitReact_Right', death: 'Death', butt: 'Attack_Headbutt', kick: 'Attack_Kick' },
      tint: { Main: '#4b5262', Main_Light: '#8d96a8', Horns: '#f1e2a8', Hooves: '#3a3027' } },
    mush: { file: 'Mushroom_King', h: 3.55, rim: '#f2d6ff',
      clips: { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), hit: CA('HitReact'), death: CA('Death'), jump: CA('Jump'), punch: CA('Punch'), swing: CA('Weapon') },
      tint: { MushroomKing_Secondary: '#8a3fd0', MushroomKing_Main: '#d2ad86', Orc_Main: '#6f8f3a' } },
    ogre: { file: 'Blue_Demon', h: 3.9, rim: '#bfe9ff',
      clips: { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), hit: CA('HitReact'), death: CA('Death'), jump: CA('Jump'), punch: CA('Punch'), swing: CA('Weapon') },
      tint: { BlueDemon_Main: '#2f6f9a', BlueDemon_Secondary: '#d9a425' } },
    dragon: { file: 'Dragon_Evolved', h: 4.3, rim: '#ffe0a0', fly: true,
      clips: { idle: CA('Flying_Idle'), walk: CA('Flying_Idle'), run: CA('Fast_Flying'), hit: CA('HitReact'), death: CA('Death'), butt: CA('Headbutt'), punch: CA('Punch') },
      tint: { Dragon_Main: '#c8401f', Dragon_Secondary: '#ffb648', Dragon_Horn: '#3a2a2a' } }
  };

  async function loadGlb(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('โหลดไฟล์ ' + url.split('/').pop() + ' ไม่สำเร็จ');
    const ab = await res.arrayBuffer();
    return new Promise((ok, bad) => new THREE.GLTFLoader().parse(ab, '', ok, bad));
  }
  M.load = function (id) {
    const d = M.DEFS[id]; if (!d) return Promise.reject(new Error('ไม่รู้จักมอนสเตอร์ ' + id));
    if (cache[id]) return Promise.resolve(cache[id]);
    if (!loading[id]) loading[id] = loadGlb(M.base + 'monsters/' + d.file + '.glb').then(g => (cache[id] = g));
    return loading[id];
  };

  M.build = function (id) {
    const d = M.DEFS[id], g = cache[id];
    if (!g) throw new Error('ยังไม่ได้โหลดมอนสเตอร์ ' + id);
    const root = new THREE.Group();
    const base = THREE.SkeletonUtils.clone(g.scene);
    base.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(base, true);
    const k = d.h / Math.max(0.1, box.max.y - (d.fly ? 0 : Math.min(0, box.min.y)));
    base.scale.multiplyScalar(k);
    // ตัวยาว (ไดโนเสาร์): ตัวไม่ได้อยู่กลางจุดหมุน › เลื่อนให้กลางลำตัวอยู่ที่จุดยืน · rotY = โมเดลที่หันคนละทางกับเกม
    const pivot = new THREE.Group(); pivot.add(base);
    if (d.rotY) pivot.rotation.y = d.rotY;
    if (d.center) { const c = box.getCenter(new THREE.Vector3()); base.position.x -= c.x * k; base.position.z -= c.z * k; }
    if (d.shiftZ) base.position.z += d.shiftZ * d.h;
    root.add(pivot);
    root.updateMatrixWorld(true);
    const hero = { root, base, pivot, meshes: [], mats: [], outlines: [], sockets: {}, weaponMeshes: [], tip: null, twist: 0, height: d.h, curName: null, def: d, id };
    const list = []; base.traverse(o => { if (o.isSkinnedMesh || o.isMesh) list.push(o); });
    list.forEach(src => {
      const mats = Array.isArray(src.material) ? src.material : [src.material];
      const nm = mats.map(m => {
        const tint = d.tint && d.tint[m.name];
        // โมเดลที่ใช้ภาพลายผิว (หุ่นยนต์ โครงกระดูก) เก็บภาพเดิมไว้ · ที่เหลือใช้สีเรียบตามชื่อวัสดุ
        const map = d.map && m.map ? m.map : null;
        const mat = Mats.hero(map, { base: tint ? new THREE.Color(tint) : map ? new THREE.Color('#ffffff') : m.color, rim: d.rim, rimAmt: 0.32 });
        if (d.glow && d.glow[m.name]) { mat.emissive = new THREE.Color(d.glow[m.name]); mat.emissiveIntensity = 1; }
        mat.name = m.name; mat.side = m.side; // บางชิ้น (หมวกเห็ด) เป็นแผ่นสองหน้า ต้องวาดทั้งสองด้าน
        hero.mats.push(mat); return mat;
      });
      src.material = Array.isArray(src.material) ? nm : nm[0];
      src.castShadow = true; src.frustumCulled = false;
      hero.meshes.push(src);
      // เส้นขอบการ์ตูน (หนาตามขนาดจริงในโลก ไม่ใส่ที่ตา)
      if (/Eye/.test(mats[0].name) || mats.some(m => m.side === THREE.DoubleSide)) return; // แผ่นสองหน้าใส่เส้นขอบไม่ได้ (จะบังผิวจริง)
      const ws = src.matrixWorld.getMaxScaleOnAxis() || 1;
      const om = Mats.outline(d.h * 0.0042 / ws, '#14121c');
      const o = src.isSkinnedMesh ? new THREE.SkinnedMesh(src.geometry, om) : new THREE.Mesh(src.geometry, om);
      if (src.isSkinnedMesh) o.bind(src.skeleton, src.bindMatrix);
      o.position.copy(src.position); o.quaternion.copy(src.quaternion); o.scale.copy(src.scale);
      o.frustumCulled = false; src.parent.add(o); hero.outlines.push(o);
    });
    // กระดูกสำคัญ: หัว (ปากพ่นไฟ/ปาหิน) มือขวา
    const bones = {}; base.traverse(o => { if (o.isBone) bones[o.name] = o; });
    hero.bones = bones;
    const find = (re) => Object.keys(bones).find(n => re.test(n));
    hero.sockets.head = bones[find(/^Head$|Head$/) || find(/Head/i) || find(/Neck/i)] || base;
    hero.sockets.r = bones[find(/(Hand|Fist|Wrist).*R$|R.*(Hand|Fist)|Hand\.R|HandR/i) || ''] || hero.sockets.head;
    hero.sockets.chest = bones[find(/Chest|Spine|Body/i) || ''] || base;
    const neck = bones[find(/^Neck$|^Neck2$|^Neck1$/) || ''] || null;
    // อาวุธในมือ (โครงกระดูกไม่มีอาวุธในไฟล์) ใช้อาวุธชุดเดียวกับฮีโร่ ขยายตามตัว
    if (d.weapon && typeof Weapons !== 'undefined') {
      const wp = Weapons.build(d.weapon.id, d.weapon.forge || 0, d.weapon.finish || 'matte', {});
      const hand = bones[find(/handslot\.r/i) || ''] || hero.sockets.r;
      if (wp && hand) {
        const ws = new THREE.Vector3(); hand.getWorldScale(ws);
        wp.obj.scale.setScalar((d.weapon.scale || 1) / Math.max(1e-4, ws.y));
        if (d.weapon.rot) wp.obj.rotation.set(d.weapon.rot[0], d.weapon.rot[1], d.weapon.rot[2]);
        hand.add(wp.obj); hero.weapon = wp; hero.tip = wp.tip;
        wp.mats.forEach(m => hero.mats.push(m)); wp.outlines.forEach(o => hero.outlines.push(o));
      }
    }

    // ท่าทาง
    hero.mixer = new THREE.AnimationMixer(base);
    const clipBy = {}; g.animations.forEach(c => { clipBy[c.name] = c; });
    const keyOf = (name) => {
      if (d.clips[name]) return name;
      if (/Death/i.test(name)) return 'death';
      if (/Hit/i.test(name)) return 'hit';
      if (/Jog|Run/i.test(name)) return 'run';
      if (/Walk/i.test(name)) return 'walk';
      return 'idle';
    };
    hero.actions = {};
    hero.clipDur = (key) => { const c = clipBy[d.clips[keyOf(key)]]; return c ? c.duration : 0.6; };
    hero.play = (name, o) => {
      o = o || {};
      const key = keyOf(name), clip = clipBy[d.clips[key]];
      // ไม่มีท่าล้มในไฟล์ (งู): ล้มตัวลงด้วยการเอียงทั้งตัว · เล่นท่าอื่นเมื่อไรก็ลุกขึ้น
      if (!clip) { if (key === 'death') hero.lean.topT = 1; return null; }
      if (key !== 'death') hero.lean.topT = 0;
      let a = hero.actions[key];
      if (!a) { a = hero.mixer.clipAction(clip); hero.actions[key] = a; }
      const prev = hero.cur;
      if (prev === a && !o.restart) { if (o.speed != null) a.timeScale = o.speed; return a; }
      a.reset();
      a.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1);
      a.clampWhenFinished = !o.loop;
      a.timeScale = o.speed || 1; a.enabled = true; a.setEffectiveWeight(1);
      if (o.at) a.time = clip.duration * o.at;
      if (prev && prev !== a) a.crossFadeFrom(prev, o.fade != null ? o.fade : 0.18, false);
      a.play();
      hero.cur = a; hero.curName = key;
      return a;
    };
    /* ค้างท่าไว้ที่ช่วงหนึ่งของท่า (เช่น ล้มนอนอยู่) */
    hero.hold = (frac) => { const a = hero.cur; if (!a) return; a.time = a.getClip().duration * frac; a.timeScale = 0; };
    hero.has = (name) => !!clipBy[d.clips[name]];
    /* ท่าทางเสริมด้วยโค้ด (ทุกตัว แม้ตัวที่ไม่มีท่าสะดุ้งในไฟล์):
       lean = เอียงตัวเข้าโค้ง/โน้มไปหน้าตอนวิ่ง · flinch = สะดุ้งถอยตอนโดนตี (สปริง) · look = หันหัวมองเป้าหมาย */
    const L = hero.lean = { roll: 0, pitch: 0, rollT: 0, pitchT: 0, fl: 0, flv: 0, look: 0, lookT: 0, tp: 0, topT: 0 };
    const head = hero.sockets.head !== base ? hero.sockets.head : null;
    const hq0 = new THREE.Quaternion(), nq0 = new THREE.Quaternion(), pq = new THREE.Quaternion(), qw = new THREE.Quaternion(), qd = new THREE.Quaternion();
    let looked = false;
    const turnBone = (bone, a) => {
      bone.parent.getWorldQuaternion(pq);
      qw.setFromAxisAngle(UP, a);
      qd.copy(pq).invert().multiply(qw).multiply(pq);
      bone.quaternion.premultiply(qd);
    };
    hero.update = (dt) => {
      // คืนค่ากระดูกก่อนเล่นท่า (กันหมุนสะสมถ้าท่านั้นไม่ได้ขยับกระดูกหัว)
      if (looked) { head.quaternion.copy(hq0); if (neck) neck.quaternion.copy(nq0); looked = false; }
      hero.mixer.update(dt);
      const e = Math.min(1, dt * 7);
      L.roll += (L.rollT - L.roll) * e; L.pitch += (L.pitchT - L.pitch) * e;
      L.flv += (-L.fl * 160 - L.flv * 15) * dt; L.fl += L.flv * dt;
      if (Math.abs(L.fl) < 1e-4 && Math.abs(L.flv) < 1e-3) { L.fl = 0; L.flv = 0; }
      L.tp += (L.topT - L.tp) * Math.min(1, dt * 3.2);
      pivot.rotation.x = L.pitch + L.fl; pivot.rotation.z = L.roll + L.tp * 1.45;
      L.look += (L.lookT - L.look) * Math.min(1, dt * 5);
      if (head && dt > 0 && Math.abs(L.look) > 0.003) {
        hq0.copy(head.quaternion); if (neck) nq0.copy(neck.quaternion); looked = true;
        root.updateMatrixWorld(true);
        if (neck) { turnBone(neck, L.look * 0.45); neck.updateMatrixWorld(true); turnBone(head, L.look * 0.55); }
        else turnBone(head, L.look);
      }
    };
    hero.flinch = (k) => { L.flv -= 2.6 * Math.min(1.4, k || 1); };
    hero.setHit = (v) => hero.mats.forEach(m => m.userData.u && (m.userData.u.uHit.value = v));
    hero.setRim = (hex, amt) => hero.mats.forEach(m => { const u = m.userData.u; if (!u) return; u.uRim.value.set(hex); u.uRimAmt.value = amt; });
    hero.setFade = (v) => { hero.mats.forEach(m => { m.transparent = true; m.userData.u && (m.userData.u.uFade.value = v); }); hero.outlines.forEach(o => { o.material.transparent = true; o.material.userData.u.uFade.value = v; }); };
    hero.setExpr = () => { };
    hero.upper = () => { }; hero.upperOff = () => { }; hero.upperName = () => null;
    hero.dispose = () => { hero.mats.forEach(m => m.dispose()); hero.outlines.forEach(o => o.material.dispose()); };
    hero.play('idle', { loop: true });
    return hero;
  };
  return M;
})();

/* ---- primary-arena/35-weapons.js ---- */
/* ===== Weapons: อาวุธ Quaternius (CC0) + อาวุธเวทสร้างด้วยโค้ด (คทา ลูกแก้ว เป็นของประกอบ ไม่ใช่ตัวละคร)
   ทุกชิ้นใช้เชดเดอร์ตัวละคร (ผิวพิเศษ + แสงขอบตามระดับตีบวก) และมีจุดปลายอาวุธ (tip) ไว้ปล่อยแสง/กระสุน ===== */
const Weapons = (() => {
  const W = {};
  const src = {}; // id › {meshes:[{geo,color}], size}
  const SCALE = 0.19;
  const STAFF_HOLD = 0.76; // จุดจับคทาวัดจากปลายล่าง (หัวคทาอยู่ที่ 1.08)
  const FILES = ['Axe', 'Axe_Double', 'Axe_Small', 'Bow_Evil', 'Bow_Golden', 'Bow_Wooden', 'Bow_Wooden2', 'Claymore', 'Dagger', 'Dagger_2',
    'Hammer_Double', 'Hammer_Small', 'Scythe', 'Shield_Celtic_Golden', 'Shield_Heater', 'Shield_Heater_2', 'Shield_Round', 'Shield_Round_2', 'Arrow'];

  W.load = async function (base) {
    const loader = new THREE.GLTFLoader();
    await Promise.all(FILES.map(async (f) => {
      try {
        const g = await new Promise((ok, bad) => loader.load(base + 'weapons/' + f + '.glb', ok, null, bad));
        const meshes = [];
        g.scene.updateMatrixWorld(true);
        g.scene.traverse(o => {
          if (!o.isMesh) return;
          const geo = o.geometry.clone(); geo.applyMatrix4(o.matrixWorld);
          meshes.push({ geo, color: o.material.color ? o.material.color.clone() : new THREE.Color(0.7, 0.7, 0.7) });
        });
        const box = new THREE.Box3(); meshes.forEach(m => { m.geo.computeBoundingBox(); box.union(m.geo.boundingBox); });
        src[f] = { meshes, box };
      } catch (e) { console.warn('โหลดอาวุธไม่ได้', f, e); }
    }));
  };

  /* จุดจับอาวุธในฝ่ามือ: ใบอาวุธ (แกน +Y ของโมเดล) ชี้ไปทางนิ้วโป้ง (หน้าตัวละคร -Z ของโครง VRoid) */
  W.socket = function (hand, side) {
    const s = new THREE.Object3D(); s.name = 'sock_' + side;
    if (!hand) return s;
    s.position.set(side === 'r' ? 0.055 : -0.055, -0.022, 0.004);
    s.rotation.set(-Math.PI / 2, 0, 0);
    hand.add(s);
    return s;
  };

  /* จุดจับของอาวุธสองมือ (ใช้เมื่อ opts.rig): dx dy = เลื่อนโมเดลในมือ (เมตร) · lh = ระยะมือซ้ายจากมือขวาตามแนวด้าม (+ ไปทางหัวอาวุธ) · pole = อาวุธด้ามยาว */
  const GRIP = { Claymore: { dy: -0.2, lh: -0.115 }, Axe_Double: { dx: -0.125, dy: 0.34, lh: 0.3, pole: 1 }, Hammer_Double: { dy: 0.2, lh: 0.28, pole: 1 }, Scythe: { dy: 0, lh: 0.28, pole: 1 } };
  W.grip = (id) => GRIP[id] || null;
  /* ธนูที่ง้างได้: สายเป็นเส้น 3 จุด (ปลายคันบน จุดพาดลูก ปลายคันล่าง) + ลูกธนูพาดสาย (ของประกอบ วาดด้วยโค้ดได้) */
  function makeBow(grp, sb, K) {
    const sx = (sb.min.x + sb.max.x) / 2 * K, sy = sb.max.y * K;
    const pos = new Float32Array([sx, sy, 0, sx, 0, 0, sx, -sy, 0]);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0xf4f1e6 })); line.frustumCulled = false; grp.add(line);
    const arrow = new THREE.Group(), L = 0.62;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, L, 6), new THREE.MeshBasicMaterial({ color: 0xe6d6b0 })); shaft.rotation.z = Math.PI / 2; shaft.position.x = -L / 2; arrow.add(shaft);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.07, 6), new THREE.MeshBasicMaterial({ color: 0xdfe6f2 })); head.rotation.z = Math.PI / 2; head.position.x = -L - 0.03; arrow.add(head);
    [0, 1, 2].forEach(i => { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.022), new THREE.MeshBasicMaterial({ color: 0xff5a6a, side: THREE.DoubleSide })); f.position.set(-0.06, 0, 0); f.rotation.x = i * Math.PI / 3; arrow.add(f); });
    arrow.position.x = sx; arrow.visible = false; grp.add(arrow);
    return { sx, set(p, show) { pos[3] = sx + p; lg.attributes.position.needsUpdate = true; arrow.position.x = sx + p; arrow.visible = !!show; } };
  }

  function glowOf(forge) { return Catalog.forge.glow[Math.min(forge || 0, 5)]; }

  /* สร้างอาวุธ · isOff = ของมือรอง */
  W.build = function (id, forge, finish, opts, isOff) {
    opts = opts || {};
    const def = (isOff ? Catalog.offhands : Catalog.weapons).find(x => x.id === id);
    if (!def) return null;
    const grp = new THREE.Group(); grp.name = 'wp_' + id;
    const mats = [], outlines = [];
    const glowHex = glowOf(forge);
    let tip = new THREE.Object3D(), bow = null;
    if (def.code) {
      buildMagic(id, grp, mats, glowHex, forge, finish);
      // คทา: จับตรงใกล้หัวคทา (ใต้หัวราว 0.3 ม.) ไม่ใช่ปลายล่าง (ผู้ใช้สั่ง 6 ธ.ค. 69) › เลื่อนทั้งคทาลงให้มือตรงจุดนั้น
      const hold = id === 'Orb_Off' ? 0 : STAFF_HOLD;
      if (hold) grp.children.forEach(c => { c.position.y -= hold; });
      tip.position.set(0, id === 'Orb_Off' ? 0.12 : 1.08 - hold, 0);
    } else {
      const s = src[def.mesh || id]; if (!s) return null;
      const inner = new THREE.Group();
      const isShield = /^Shield/.test(id), isBow = /^Bow/.test(id);
      const K = SCALE * (def.scale || 1), tint = def.tint ? new THREE.Color(def.tint) : null; // scale/tint: อาวุธที่ใช้โมเดลร่วมกันแต่ขนาดและสีของตัวเอง
      const gp = opts.rig ? GRIP[id] : null;
      let strBox = null;
      s.meshes.forEach(m => {
        // ธนูของฮีโร่: ตัดสายแข็งของโมเดลออก (เส้นบางยาว) แล้วใช้สายที่ง้างได้แทน
        if (isBow && opts.rig) { const bb = m.geo.boundingBox; if (bb && (bb.max.x - bb.min.x) < (bb.max.y - bb.min.y) * 0.02) { strBox = bb; return; } }
        const mat = Mats.weapon(tint ? m.color.clone().lerp(tint, def.tintK != null ? def.tintK : 0.65) : m.color, glowHex, forge || 0, finish);
        if (isShield) mat.side = THREE.DoubleSide; // โมเดลโล่มีผิวด้านเดียว มองจากหลังจะทะลุ
        const mesh = new THREE.Mesh(m.geo, mat); mesh.castShadow = true; inner.add(mesh); mats.push(mat);
        if (opts.outline !== false) { const o = new THREE.Mesh(m.geo, Mats.outline(0.035, opts.outlineC)); inner.add(o); outlines.push(o); }
        if ((forge || 0) >= 1) { const gm = new THREE.Mesh(m.geo, Mats.glow(glowHex, 0.3 + forge * 0.2, { side: THREE.BackSide })); gm.scale.setScalar(1.06); inner.add(gm); }
      });
      inner.scale.setScalar(K);
      /* โล่: หน้าโล่ = แกน +Z ของโมเดล ให้ตรงแกน +Z ของซ็อกเก็ต (ด้านหลังมือ/นอกแขน ท่าตั้งโล่ชี้ไปหาศัตรู)
         ด้านบนโล่ = +Y · เลื่อนศูนย์กลางไปทางข้อศอก (+X) ให้ด้ามจับอยู่ในกำมือ */
      if (isShield) { inner.rotation.set(0, 0, 0); inner.position.set(0.04, 0, 0.08); }
      if (isBow) { if (opts.rig && strBox) { bow = makeBow(grp, strBox, K); } else inner.rotation.set(0, Math.PI, 0); }
      if (gp) inner.position.set(gp.dx || 0, gp.dy || 0, 0);
      grp.add(inner);
      // ธนู: ลูกออกจากกลางคัน (ตรงด้ามจับที่วางลูกธนู) ไม่ใช่ปลายคันด้านบน · อาวุธอื่นใช้ปลายใบ
      if (isBow) { tip.position.set(0, (s.box.min.y + s.box.max.y) / 2 * K, 0); tip.userData.bow = true; }
      else tip.position.set(0, s.box.max.y * K * 0.92 + (gp ? gp.dy || 0 : 0), 0);
    }
    grp.add(tip);
    if (opts.glitch) mats.forEach(m => m.userData.u && (m.userData.u.uGlitch.value = opts.glitch));
    return { obj: grp, mats, outlines, tip, bow };
  };

  /* อาวุธเวท (คทาสองมือทุกชิ้น): คทาข้อมูล (ตัวเริ่มต้น) / คทาคริสตัล / คทาโนวา · ลูกแก้วเสริมพลัง = ของมือรองของสายดาบ */
  function buildMagic(id, grp, mats, glowHex, forge, finish) {
    const coreCol = id === 'Staff_Nova' ? '#ff5cd6' : id === 'Staff_Crystal' ? '#5ef2ff' : '#7fb4ff';
    const addGlow = (geo, col, k, pos, rot) => { const m = new THREE.Mesh(geo, Mats.glow(col, k)); if (pos) m.position.copy(pos); if (rot) m.rotation.copy(rot); grp.add(m); return m; };
    if (id === 'Orb_Data') {
      /* คทาไม้ปลายแยกสองง่าม ประคองลูกแก้วข้อมูลไว้ตรงกลาง (ยาวเท่าคทาอื่น จับสองมือ) */
      const wood = Mats.weapon('#8a5a34', glowHex, forge || 0, finish);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.024, 1.08, 8), wood); shaft.position.y = 0.37; grp.add(shaft); mats.push(wood);
      const band = Mats.weapon('#cfd8e6', glowHex, forge || 0, 'chrome');
      [0.08, 0.84].forEach(y => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.035, 8), band); r.position.y = y; grp.add(r); }); mats.push(band);
      [-1, 1].forEach(s => { const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.015, 0.26, 6), wood); prong.position.set(s * 0.05, 1.0, 0); prong.rotation.z = -s * 0.42; grp.add(prong); });
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 1), Mats.hero(null, { base: new THREE.Color('#9fd8ff'), finish: 'crystal', rim: glowHex, rimAmt: 0.9 }));
      shell.position.y = 1.08; grp.add(shell); mats.push(shell.material);
      addGlow(new THREE.IcosahedronGeometry(0.036, 0), coreCol, 3.2, new THREE.Vector3(0, 1.08, 0));
      const ring = addGlow(new THREE.TorusGeometry(0.105, 0.005, 6, 40), glowHex, 2.4, new THREE.Vector3(0, 1.08, 0), new THREE.Euler(Math.PI / 2.4, 0, 0));
      grp.userData.spin = [ring, shell];
      return;
    }
    if (id === 'Orb_Off') {
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), Mats.hero(null, { base: new THREE.Color('#9fd8ff'), finish: 'crystal', rim: glowHex, rimAmt: 0.9 }));
      shell.position.y = 0.11; grp.add(shell); mats.push(shell.material);
      addGlow(new THREE.IcosahedronGeometry(0.04, 0), coreCol, 3.2, new THREE.Vector3(0, 0.11, 0));
      const ring = addGlow(new THREE.TorusGeometry(0.11, 0.006, 6, 40), glowHex, 2.4, new THREE.Vector3(0, 0.11, 0), new THREE.Euler(Math.PI / 2.4, 0, 0));
      grp.userData.spin = [ring, shell];
      return;
    }
    const shaftMat = Mats.weapon(id === 'Staff_Nova' ? '#2a2140' : '#dfe6f5', glowHex, forge || 0, finish);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 1.1, 8), shaftMat); shaft.position.y = 0.38; grp.add(shaft); mats.push(shaftMat);
    const capMat = Mats.weapon(id === 'Staff_Nova' ? '#ffd34f' : '#7fe8ff', glowHex, forge || 0, 'chrome');
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 0.08, 6), capMat); cap.position.y = 0.95; grp.add(cap); mats.push(capMat);
    const crystal = addGlow(new THREE.OctahedronGeometry(0.075, 0), coreCol, 2.6, new THREE.Vector3(0, 1.08, 0));
    crystal.scale.y = 1.7;
    const r1 = addGlow(new THREE.TorusGeometry(0.12, 0.006, 6, 48), coreCol, 2.2, new THREE.Vector3(0, 1.08, 0), new THREE.Euler(Math.PI / 2, 0, 0));
    const r2 = id === 'Staff_Nova' ? addGlow(new THREE.TorusGeometry(0.16, 0.005, 6, 48), '#ffd34f', 2.0, new THREE.Vector3(0, 1.08, 0), new THREE.Euler(Math.PI / 3, 0.4, 0)) : null;
    grp.userData.spin = [crystal, r1, r2].filter(Boolean);
  }

  /* หมุนของประดับอาวุธเวท (เรียกทุกเฟรมจาก hero.update) */
  W.tick = function (obj, t) {
    obj.traverse(o => { if (o.userData.spin) o.userData.spin.forEach((m, i) => { m.rotation.y = t * (1.2 + i * 0.7); }); });
  };
  W.arrowGeo = () => src.Arrow ? src.Arrow.meshes : null;
  return W;
})();

/* ---- primary-arena/40-world.js ---- */
/* ===== World: ฉากธรรมชาติโทนกลางวันสว่าง แบบเกมแฟนตาซีอนิเมะ (ไม่มีตัวละครวาดด้วยโค้ด มีแต่ฉาก/แสง)
   ท้องฟ้า: ไล่สีกลางวัน ดวงอาทิตย์ เมฆปุยเคลื่อนช้า · พื้นดิน: เนินหญ้า ทะเลสาบ ภูเขาไกลในหมอก
   สนาม: ลานหินโบราณปูเป็นวง วงเวทกลางลาน เสาหินพัง คริสตัลลอย · ต้นไม้/พุ่มไม้/หญ้าไหวตามลม ดอกไม้ กลีบไม้ปลิว
   เกาะลอยฟ้ามีน้ำตก · แต่ละกลุ่มวิชาได้ฤดู/ภูมิประเทศคนละแบบ ===== */
const World = (() => {
  const Wd = {};
  const C = (h) => new THREE.Color(h);
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  /* ---------- สัญญาณรบกวนแบบกำหนดผลได้ (ฉากเดิมทุกครั้ง) ---------- */
  function hash2(x, y) { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, o) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < (o || 4); i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s / (1 - Math.pow(0.5, o || 4)); }
  function rng(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const GLSL_NOISE = `
    float w_h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float w_n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(w_h21(i), w_h21(i + vec2(1.0, 0.0)), f.x), mix(w_h21(i + vec2(0.0, 1.0)), w_h21(i + vec2(1.0, 1.0)), f.x), f.y); }
    float w_fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * w_n2(p); p = p * 2.02 + vec2(17.0, 9.0); a *= 0.5; } return s / 0.97; }`;

  /* ---------- ธีมประจำกลุ่มวิชา (ฤดู/ภูมิประเทศ) ---------- */
  Wd.THEMES = {
    CS: { name: 'ทุ่งหญ้าฟ้าใส', skyTop: '#2c74d8', skyMid: '#6fb2f0', horizon: '#d9f1ff', cloud: '#ffffff', sun: '#fff1d2', sunDir: [0.62, 0.6, -0.5], fog: '#c3e2f8',
      grass: ['#3f8f2c', '#6db53a', '#a9d955'], sand: '#e6d7a4', rock: '#8d919b', snow: '#f4f8ff', stone: '#e3dccd', stone2: '#b9ae9a', inlay: '#e0b44a',
      tree: 'round', leaf: ['#2f7f34', '#4fa03c', '#79c04a'], trunk: '#76503a', flowers: ['#ffffff', '#ffe066', '#8fc6ff', '#ff9ec7'], petal: ['#ffffff', '#fff3b0', '#d8ffd0'],
      accent: '#2fc8ff', line: '#7fe6ff', lake: 0.6, water: ['#3fb0e0', '#8fe8ee'] },
    DT: { name: 'หุบเขาใบไม้แดง', skyTop: '#3a78d0', skyMid: '#86b8ea', horizon: '#ffe9cc', cloud: '#fff8ee', sun: '#ffe2b8', sunDir: [0.7, 0.5, -0.5], fog: '#f2dcc4',
      grass: ['#8a8f2e', '#b3a63c', '#dcc462'], sand: '#e8d2a0', rock: '#9a8f86', snow: '#fff8f0', stone: '#e8dcc6', stone2: '#c0a98a', inlay: '#e88a2e',
      tree: 'round', leaf: ['#c9461c', '#e9792a', '#f4b23c'], trunk: '#5c3a26', flowers: ['#fff2d0', '#ffcf5a', '#ff8f5a'], petal: ['#f08a2a', '#e0541e', '#f6c04a'],
      accent: '#ff9a2e', line: '#ffcf7a', lake: 0.4, water: ['#3d8fc0', '#86d0d8'] },
    IT: { name: 'ทะเลสาบป่าสน', skyTop: '#2a70d2', skyMid: '#68b0ee', horizon: '#d6f6ff', cloud: '#ffffff', sun: '#f6fbff', sunDir: [0.55, 0.65, -0.52], fog: '#bfe6f0',
      grass: ['#2f8a52', '#4fae5c', '#8fd468'], sand: '#dccf9e', rock: '#88929a', snow: '#f8fcff', stone: '#dfe0d6', stone2: '#a9ada0', inlay: '#3ee0b0',
      tree: 'pine', leaf: ['#1f5f45', '#2e7d55', '#4a9e62'], trunk: '#5e4030', flowers: ['#ffffff', '#c8f0ff', '#fff59a'], petal: ['#ffffff', '#d8fff0'],
      accent: '#2fe0b0', line: '#9affde', lake: 1, water: ['#1f8fc0', '#6fe0d8'] },
    MATH: { name: 'เนินดอกซากุระ', skyTop: '#4a82dc', skyMid: '#8fbcf2', horizon: '#ffe6f2', cloud: '#fff6fb', sun: '#fff0f4', sunDir: [0.6, 0.58, -0.55], fog: '#f4dcea',
      grass: ['#5aa040', '#82bf4c', '#bfe07a'], sand: '#f0dcc0', rock: '#9c95a0', snow: '#fff6fb', stone: '#f0e6e0', stone2: '#c8b4b0', inlay: '#ff6fae',
      tree: 'round', leaf: ['#ff9fc4', '#ffbfd6', '#ffdbe8'], trunk: '#6a4436', flowers: ['#ffffff', '#ffc4dc', '#fff0a0'], petal: ['#ffc4dc', '#ffe0ec', '#ffffff'],
      accent: '#ff5fa8', line: '#ffb0d6', lake: 0.5, water: ['#4a9fd8', '#a0e4ee'] },
    GEN: { name: 'ทุ่งดอกไม้ยามเย็น', skyTop: '#4e78cc', skyMid: '#9bb6e8', horizon: '#ffd7a2', cloud: '#fff1de', sun: '#ffcf8a', sunDir: [0.78, 0.3, -0.55], fog: '#f2d8b8',
      grass: ['#6f9a34', '#a2b848', '#dccf62'], sand: '#ecd6a0', rock: '#9a8e86', snow: '#fff4e8', stone: '#efe0c8', stone2: '#c4a888', inlay: '#a77bff',
      tree: 'round', leaf: ['#4f8a34', '#7cae42', '#d8b848'], trunk: '#6a4630', flowers: ['#ffffff', '#ffd25a', '#c79aff', '#ff8fa8'], petal: ['#ffe9a0', '#ffffff', '#e0c8ff'],
      accent: '#a77bff', line: '#d6c4ff', lake: 0.5, water: ['#3f86c8', '#f0c890'] },
    RAID: { name: 'ลานศิลาโบราณยามพลบ', skyTop: '#3c3f9c', skyMid: '#8a74c8', horizon: '#ffb592', cloud: '#ffe0d8', sun: '#ffb07a', sunDir: [0.3, 0.2, -0.93], fog: '#d8aab8',
      grass: ['#4f7f46', '#6f9a52', '#a3bf6a'], sand: '#d8c09a', rock: '#8a8296', snow: '#ffeef0', stone: '#ddd0d0', stone2: '#a8949a', inlay: '#ff3e6c',
      tree: 'round', leaf: ['#5e4c9c', '#7c62b8', '#a888d8'], trunk: '#4a3640', flowers: ['#ffffff', '#ffb0c8', '#c8b0ff'], petal: ['#ffd0e0', '#e0d0ff'],
      accent: '#ff3e6c', line: '#ffa0b8', lake: 0.6, water: ['#4a5fb0', '#ffb0a0'] }
  };
  const SUN = (th) => new THREE.Vector3().fromArray(th.sunDir).normalize();

  /* ---------- ท้องฟ้ากลางวัน + เมฆปุย + ดวงอาทิตย์ ---------- */
  function skyMat(th, dim) {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uTime: Mats.time, uTop: { value: C(th.skyTop) }, uMid: { value: C(th.skyMid) }, uHor: { value: C(th.horizon) }, uCloud: { value: C(th.cloud) },
        uSunC: { value: C(th.sun) }, uSun: { value: SUN(th) }, uGround: { value: C(th.grass[0]) }, uDim: { value: dim || 1 } },
      vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }`,
      fragmentShader: `uniform float uTime, uDim; uniform vec3 uTop, uMid, uHor, uCloud, uSunC, uSun, uGround; varying vec3 vP;` + GLSL_NOISE + `
        void main(){
          vec3 d = normalize(vP); float y = d.y;
          vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.2, y)); col = mix(col, uTop, smoothstep(0.16, 0.8, y));
          col = mix(col, uGround * 0.8, smoothstep(0.0, -0.2, y));
          float sd = max(dot(d, uSun), 0.0);
          col += uSunC * (pow(sd, 5.0) * 0.22 + pow(sd, 48.0) * 0.6);
          col = mix(col, uSunC * 1.1, pow(sd, 3.0) * 0.22 * (1.0 - smoothstep(0.0, 0.45, y)));
          if (y > 0.0) {
            vec2 uv = d.xz / (y + 0.14) * 1.1 + vec2(uTime * 0.008, uTime * 0.003);
            float n = w_fbm(uv * 0.85);
            float cov = smoothstep(0.6, 0.7, n) * smoothstep(0.0, 0.1, y);
            float under = smoothstep(0.55, 0.85, w_fbm(uv * 0.85 + vec2(0.05, -0.04)));
            vec3 cc = mix(uCloud * 1.05, mix(uCloud, uHor, 0.45) * 0.86, under);
            cc += uSunC * pow(sd, 6.0) * 0.55;
            col = mix(col, cc, cov * 0.95);
          }
          col += uSunC * smoothstep(0.9992, 0.9996, sd) * 14.0;
          gl_FragColor = vec4(col * uDim, 1.0);
        }`
    });
  }
  function sky(th) { const s = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), skyMat(th)); s.renderOrder = -10; s.frustumCulled = false; return s; }

  /* แผนที่สะท้อนแสงรอบตัว (ให้หิน/โลหะสะท้อนฟ้า) สร้างครั้งเดียวต่อธีม */
  const envCache = {};
  function envFor(id, th) {
    if (envCache[id]) return envCache[id];
    const r = Engine.renderer; if (!r) return null;
    const sc = new THREE.Scene(); const m = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat(th)); sc.add(m);
    const pm = new THREE.PMREMGenerator(r);
    const rt = pm.fromScene(sc, 0.03, 0.1, 200);
    pm.dispose(); m.geometry.dispose(); m.material.dispose();
    return (envCache[id] = rt.texture);
  }

  /* ---------- ความสูงพื้นดิน: ลานราบ › เนินหญ้า › ทะเลสาบ › ภูเขาไกล ---------- */
  function makeHeight(R, th, seed) {
    const sx = seed * 13.1, sz = seed * 7.7;
    const la = (seed * 2.399) % (Math.PI * 2);
    const lake = th.lake ? { x: Math.cos(la) * (R + 52), z: Math.sin(la) * (R + 52), r: 18 + 16 * th.lake } : null;
    return (x, z) => {
      const r = Math.hypot(x, z);
      const n1 = fbm(x * 0.035 + sx, z * 0.035 + sz, 4), n2 = fbm(x * 0.009 + sz, z * 0.009 + sx, 3);
      let h = smooth(R + 3, R + 36, r) * (1.2 + n1 * 7.5) + smooth(55, 170, r) * (n2 * 44 - 6) + (n1 - 0.5) * 0.9 * smooth(R + 1, R + 7, r);
      const rid = 1 - Math.abs(2 * fbm(x * 0.0055 + sx, z * 0.0055 - sz, 4) - 1);
      h += smooth(240, 420, r) * (22 + Math.pow(rid, 2.2) * 130);
      if (lake) { const d = Math.hypot(x - lake.x, z - lake.z); h = h + (-3.2 - h) * smooth(lake.r, lake.r * 0.35, d); }
      return -0.32 + (h + 0.32) * smooth(R + 0.6, R + 3.2, r);
    };
  }
  const WATER_Y = -1.0;

  /* พื้นดินแบบตาข่ายวงกลม: ละเอียดใกล้สนาม หยาบไกลออกไป ระบายสีตามความชัน/ความสูง/สัญญาณรบกวน */
  function terrain(th, H, R, far) {
    const rings = []; let rr = Math.max(0.5, R - 2), step = 0.7;
    while (rr < far) { rings.push(rr); rr += step; step *= 1.05; }
    rings.push(far);
    const seg = 192, nV = rings.length * seg + 1;
    const pos = new Float32Array(nV * 3), col = new Float32Array(nV * 3), idx = [];
    pos[0] = 0; pos[1] = H(0, 0); pos[2] = 0;
    rings.forEach((r, i) => { for (let j = 0; j < seg; j++) { const a = j / seg * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r, k = (1 + i * seg + j) * 3; pos[k] = x; pos[k + 1] = H(x, z); pos[k + 2] = z; } });
    for (let j = 0; j < seg; j++) idx.push(0, 1 + (j + 1) % seg, 1 + j);
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < seg; j++) {
      const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg, c = 1 + (i + 1) * seg + j, d = 1 + (i + 1) * seg + (j + 1) % seg;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const nor = g.attributes.normal.array;
    const G0 = C(th.grass[0]), G1 = C(th.grass[1]), G2 = C(th.grass[2]), SA = C(th.sand), RO = C(th.rock), SN = C(th.snow), SKY = C(th.skyMid), tmp = new THREE.Color();
    for (let v = 0; v < nV; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], ny = nor[v * 3 + 1];
      const p = fbm(x * 0.06 + 3.1, z * 0.06 - 1.7, 3), big = fbm(x * 0.012, z * 0.012, 3);
      tmp.copy(G0).lerp(G1, Math.min(1, p * 1.25)).lerp(G2, smooth(0.55, 0.85, big) * 0.7 + smooth(0.9, 1, ny) * 0.12);
      tmp.lerp(RO, smooth(0.86, 0.66, ny));
      tmp.lerp(SA, smooth(WATER_Y + 0.9, WATER_Y + 0.1, y));
      tmp.lerp(RO, smooth(38, 70, y) * 0.85);
      tmp.lerp(SN, smooth(105, 135, y + p * 18) * smooth(0.4, 0.7, ny));
      tmp.lerp(SKY, smooth(220, 430, Math.hypot(x, z)) * 0.32);
      col[v * 3] = tmp.r; col[v * 3 + 1] = tmp.g; col[v * 3 + 2] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.MeshLambertMaterial({ vertexColors: true });
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
    return mesh;
  }

  /* ---------- น้ำ: พื้นน้ำเต็มแผนที่ เห็นเฉพาะที่พื้นดินต่ำ (ทะเลสาบ) ---------- */
  function water(th) {
    const m = new THREE.ShaderMaterial({
      fog: true,
      uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { uTime: Mats.time, uDeep: { value: C(th.water[0]) }, uShal: { value: C(th.water[1]) }, uSky: { value: C(th.skyMid) }, uSunC: { value: C(th.sun) } }),
      vertexShader: `varying vec3 vW;
        #include <fog_pars_vertex>
        void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
        }`,
      fragmentShader: `uniform float uTime; uniform vec3 uDeep, uShal, uSky, uSunC; varying vec3 vW;` + GLSL_NOISE + `
        #include <fog_pars_fragment>
        void main(){
          vec3 V = normalize(cameraPosition - vW); float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
          vec2 uv = vW.xz * 0.07; float w = w_n2(uv + uTime * 0.04) * 0.6 + w_n2(uv * 2.7 - uTime * 0.06) * 0.4;
          vec3 c = mix(uDeep, uShal, 0.2 + smoothstep(0.25, 0.85, w) * 0.5);
          c = mix(c, uSky * 1.15, fres * 0.75);
          float gl = smoothstep(0.82, 0.9, w_n2(vW.xz * 0.8 + vec2(uTime * 0.5, uTime * 0.35)) * w_n2(vW.xz * 1.7 - uTime * 0.3));
          c += uSunC * gl * 1.6;
          gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
        }`
    });
    const g = new THREE.CircleGeometry(700, 64); g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m); mesh.position.y = WATER_Y;
    return mesh;
  }

  /* ---------- รวมรูปทรงหลายชิ้นเป็นชิ้นเดียว พร้อมสีประจำจุด และแนวตั้งฉากแบบทรงกลม (ใบไม้ดูนุ่ม) ---------- */
  function merge(parts) {
    let n = 0;
    const list = parts.map(p => { const g = p.g.index ? p.g.toNonIndexed() : p.g; if (!p.sphere) g.computeVertexNormals(); n += g.attributes.position.count; return { g, p }; });
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
    let o = 0; const v = new THREE.Vector3();
    list.forEach(({ g, p }) => {
      const P = g.attributes.position, N = g.attributes.normal;
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i);
        pos.set([v.x, v.y, v.z], (o + i) * 3);
        if (p.sphere) { const s = v.clone().sub(p.sphere).normalize(); nor.set([s.x, s.y, s.z], (o + i) * 3); }
        else nor.set([N.getX(i), N.getY(i), N.getZ(i)], (o + i) * 3);
        const k = p.shade ? p.shade(v) : 1;
        col.set([p.c.r * k, p.c.g * k, p.c.b * k], (o + i) * 3);
      }
      o += P.count;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }
  function blob(r, cx, cy, cz, seed, detail) {
    const g = new THREE.IcosahedronGeometry(r, detail == null ? 2 : detail); const P = g.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = fbm(v.x * 1.7 + seed, v.y * 1.7 + v.z * 1.3 - seed, 3); v.multiplyScalar(0.84 + n * 0.32); P.setXYZ(i, v.x + cx, v.y + cy, v.z + cz); }
    return g;
  }

  /* ต้นไม้แบบต่าง ๆ (สร้างรูปทรงครั้งเดียว ใช้ซ้ำแบบ instancing) */
  function treeGeo(th, kind) {
    const L = th.leaf.map(C), T = C(th.trunk), parts = [];
    const tr = new THREE.CylinderGeometry(0.16, 0.3, 2.6, 7); tr.translate(0, 1.3, 0); parts.push({ g: tr, c: T });
    if (kind === 'pine') {
      const lv = [[1.9, 2.6, 1.6], [1.5, 2.3, 2.9], [1.1, 2.0, 4.0], [0.7, 1.6, 4.9]];
      lv.forEach(([r, h, y], i) => { const cg = new THREE.ConeGeometry(r, h, 10, 1); cg.translate(0, y + h * 0.5 - 0.4, 0); parts.push({ g: cg, c: L[Math.min(2, i === 3 ? 2 : i === 0 ? 0 : 1)], shade: (p) => 0.7 + 0.3 * smooth(y - 0.4, y + h - 0.4, p.y) }); });
    } else {
      const b1 = new THREE.CylinderGeometry(0.07, 0.12, 1.4, 5); b1.rotateZ(0.8); b1.translate(0.45, 2.3, 0); parts.push({ g: b1, c: T });
      const b2 = new THREE.CylinderGeometry(0.07, 0.12, 1.3, 5); b2.rotateZ(-0.75); b2.rotateY(1.9); b2.translate(-0.3, 2.4, 0.3); parts.push({ g: b2, c: T });
      const bl = [[1.35, 0, 3.4, 0, 0], [1.0, 0.95, 3.0, 0.3, 1], [1.0, -0.85, 3.1, -0.4, 2], [0.95, 0.1, 4.25, -0.2, 2], [0.85, -0.2, 2.9, 0.9, 1], [0.8, 0.5, 3.1, -0.85, 0]];
      bl.forEach(([r, x, y, z, ci], i) => {
        const g = blob(r, x, y, z, i * 3.7 + 1); const ctr = new THREE.Vector3(x, y, z);
        parts.push({ g, c: L[ci], sphere: ctr, shade: (p) => 0.72 + 0.28 * smooth(2.2, 4.8, p.y) });
      });
    }
    return merge(parts);
  }
  function bushGeo(th) {
    const L = th.leaf.map(C), parts = [];
    [[0.7, 0, 0.45, 0, 1], [0.55, 0.6, 0.35, 0.1, 2], [0.5, -0.55, 0.32, -0.15, 0]].forEach(([r, x, y, z, ci], i) => parts.push({ g: blob(r, x, y, z, i * 5.1 + 2, 1), c: L[ci], sphere: new THREE.Vector3(x, y - 0.1, z), shade: (p) => 0.7 + 0.3 * smooth(0, 1, p.y) }));
    return merge(parts);
  }
  function rockGeo(th) {
    const g = new THREE.DodecahedronGeometry(1, 1); const P = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); v.multiplyScalar(0.8 + fbm(v.x * 2 + 5, v.z * 2 + v.y, 2) * 0.4); v.y *= 0.62; P.setXYZ(i, v.x, v.y, v.z); }
    return merge([{ g, c: C(th.rock), shade: (p) => 0.75 + 0.25 * smooth(-0.6, 0.6, p.y) }]);
  }

  /* วัสดุฉากแบบอนิเมะ (แสงเงา 4 ขั้นนุ่ม) + ไหวตามลม */
  let sceneGrad = null;
  function sceneGradient() {
    if (sceneGrad) return sceneGrad;
    sceneGrad = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 196, 196, 196, 255, 236, 236, 236, 255, 255, 255, 255, 255]), 4, 1, THREE.RGBAFormat);
    sceneGrad.minFilter = sceneGrad.magFilter = THREE.LinearFilter; sceneGrad.generateMipmaps = false; sceneGrad.needsUpdate = true;
    return sceneGrad;
  }
  function foliageMat(wind) {
    const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: sceneGradient() });
    if (wind) {
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = Mats.time;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            { float sw = max(0.0, transformed.y - ${wind.toFixed(2)}); vec3 ip = vec3(0.0);
              #ifdef USE_INSTANCING
                ip = instanceMatrix[3].xyz;
              #endif
              transformed.x += sin(uTime * 1.25 + ip.x * 0.21 + ip.z * 0.13) * 0.045 * sw;
              transformed.z += cos(uTime * 1.05 + ip.x * 0.17) * 0.032 * sw; }`);
      };
      m.customProgramCacheKey = () => 'wfol' + wind;
    }
    return m;
  }

  function scatter(geo, mat, items) {
    const im = new THREE.InstancedMesh(geo, mat, items.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
    items.forEach((it, i) => {
      e.set(it.tilt || 0, it.yaw || 0, (it.tilt2 || 0)); q.setFromEuler(e); s.setScalar(it.s); if (it.sy) s.y *= it.sy; p.set(it.x, it.y, it.z);
      m4.compose(p, q, s); im.setMatrixAt(i, m4);
      c.setRGB(it.k, it.k, it.k); if (it.tint) c.multiply(it.tint); im.setColorAt(i, c);
    });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.frustumCulled = false;
    return im;
  }

  /* ---------- หญ้าไหวตามลม (ทุกใบรวมเป็นชิ้นเดียว วาดครั้งเดียว) ---------- */
  function grass(th, H, opts) {
    const { count, rIn, rOut, seed, avoid } = opts;
    const R = rng(seed), G = th.grass.map(C), tmp = new THREE.Color();
    const pos = [], hh = [], col = [], ph = [], idx = [];
    let made = 0, tries = 0;
    while (made < count && tries < count * 6) {
      tries++;
      const a = R() * Math.PI * 2, r = rIn + (rOut - rIn) * Math.pow(R(), 1.7);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (avoid && avoid(x, z)) continue;
      const y = H(x, z); if (y < WATER_Y + 0.25 || y > 30) continue;
      const patch = fbm(x * 0.16 + seed, z * 0.16, 3); if (patch < 0.38 && R() < 0.7) continue;
      const ht = (0.28 + R() * 0.36) * (0.7 + patch * 0.55) * (opts.hMul || 1), wd = 0.06 + R() * 0.05, yaw = R() * Math.PI * 2, bend = (R() - 0.5) * 0.5;
      const cx = Math.cos(yaw), sz = Math.sin(yaw), base = pos.length / 3;
      tmp.copy(G[0]).lerp(G[1], R()).lerp(G[2], smooth(0.5, 0.9, patch) * R());
      const lv = [[0, 1], [0.38, 0.78], [0.72, 0.46], [1, 0]];
      lv.forEach(([t, w], k) => {
        const off = bend * t * t * ht;
        if (k < 3) {
          pos.push(x - cx * wd * w + sz * off, y + t * ht, z - sz * wd * w - cx * off, x + cx * wd * w + sz * off, y + t * ht, z + sz * wd * w - cx * off);
          hh.push(t, t); col.push(tmp.r, tmp.g, tmp.b, tmp.r, tmp.g, tmp.b); ph.push(a * 7.0, a * 7.0);
        } else { pos.push(x + sz * off, y + ht, z - cx * off); hh.push(1); col.push(tmp.r, tmp.g, tmp.b); ph.push(a * 7.0); }
      });
      for (let k = 0; k < 2; k++) { const b = base + k * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
      idx.push(base + 4, base + 5, base + 6);
      made++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aH', new THREE.Float32BufferAttribute(hh, 1));
    g.setAttribute('aC', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aPh', new THREE.Float32BufferAttribute(ph, 1));
    g.setIndex(pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
    const sun = SUN(th);
    const m = new THREE.ShaderMaterial({
      fog: true, side: THREE.DoubleSide,
      uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { uTime: Mats.time, uSunC: { value: C(th.sun) }, uLift: { value: sun.y } }),
      vertexShader: `attribute float aH; attribute vec3 aC; attribute float aPh; uniform float uTime; varying vec3 vC; varying float vH;
        #include <fog_pars_vertex>
        void main(){ vec3 p = position;
          float w = sin(uTime * 1.9 + aPh + p.x * 0.18 + p.z * 0.11) * 0.6 + sin(uTime * 0.8 + p.x * 0.05 + p.z * 0.04) * 0.5;
          p.x += w * 0.16 * aH * aH; p.z += w * 0.09 * aH * aH; vC = aC; vH = aH;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform vec3 uSunC; uniform float uLift; varying vec3 vC; varying float vH;
        #include <fog_pars_fragment>
        void main(){ vec3 c = vC * (0.5 + 0.62 * vH) * (0.75 + 0.35 * uLift) + uSunC * vH * vH * 0.08; gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
        }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
    return mesh;
  }

  /* ดอกไม้เล็ก ๆ ในหญ้า (กลีบ 5 แฉก แบน หันขึ้นฟ้า) */
  function flowerGeo() {
    const parts = [];
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const p = new THREE.CircleGeometry(0.06, 6); p.rotateX(-Math.PI / 2); p.scale(1, 1, 1.6); p.translate(0, 0, 0.07); p.rotateY(a); parts.push({ g: p, c: C('#ffffff') }); }
    const c = new THREE.CircleGeometry(0.04, 6); c.rotateX(-Math.PI / 2); c.translate(0, 0.005, 0); parts.push({ g: c, c: C('#ffd23a') });
    const st = new THREE.CylinderGeometry(0.008, 0.01, 0.3, 3); st.translate(0, -0.15, 0); parts.push({ g: st, c: C('#4f8f30') });
    const g = merge(parts); g.translate(0, 0.3, 0);
    return g;
  }

  /* ---------- กลีบไม้/ใบไม้ปลิวตามลม ---------- */
  function petals(th, count, R, hTop) {
    const g = new THREE.BufferGeometry(), r = rng(91);
    const p = new Float32Array(count * 3), s = new Float32Array(count), cc = new Float32Array(count * 3);
    const P = th.petal.map(C);
    for (let i = 0; i < count; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * R; p[i * 3] = Math.cos(a) * d; p[i * 3 + 1] = r() * hTop; p[i * 3 + 2] = Math.sin(a) * d; s[i] = r();
      const c = P[i % P.length]; cc[i * 3] = c.r; cc[i * 3 + 1] = c.g; cc[i * 3 + 2] = c.b;
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1)); g.setAttribute('aC', new THREE.BufferAttribute(cc, 3));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTime: Mats.time, uH: { value: hTop }, uR: { value: R }, uPx: { value: 1 } },
      vertexShader: `attribute float aS; attribute vec3 aC; uniform float uTime, uH, uR, uPx; varying vec3 vC; varying float vA; varying float vRot;
        void main(){ vec3 p = position; float t = uTime * (0.35 + aS * 0.4);
          p.y = mod(p.y - t * 1.2, uH); p.x = mod(p.x + t * 2.2 + sin(uTime * 0.9 + aS * 30.0) * 0.8 + uR, 2.0 * uR) - uR; p.z += cos(uTime * 0.7 + aS * 20.0) * 0.6;
          vC = aC; vA = smoothstep(0.0, 1.5, p.y) * smoothstep(uH, uH - 3.0, p.y); vRot = uTime * (1.0 + aS * 2.0) + aS * 10.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = clamp((0.16 + aS * 0.1) * 300.0 / -mv.z, 1.5, 11.0) * uPx; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; varying float vRot;
        void main(){ vec2 q = gl_PointCoord - 0.5; float cs = cos(vRot), sn = sin(vRot); q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
          float d = length(q * vec2(1.0, 2.1)); float a = smoothstep(0.5, 0.38, d) * vA; if (a < 0.02) discard;
          gl_FragColor = vec4(vC * (0.85 + 0.3 * q.y), a); }`
    });
    m.onBeforeRender = () => { m.uniforms.uPx.value = Engine.pixelRatio ? Engine.pixelRatio() : 1; };
    const pts = new THREE.Points(g, m); pts.frustumCulled = false;
    return pts;
  }

  /* ---------- ลานหินโบราณ (สนาม) ปูหินเป็นวง วงเวทกลางลาน ขอบฝังทอง ---------- */
  function plaza(th, R) {
    const g = new THREE.CircleGeometry(R + 0.55, 160); g.rotateX(-Math.PI / 2);
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.3 });
    const u = { uMoss: { value: C(th.grass[0]) }, uTime: Mats.time, uA: { value: C(th.stone) }, uB: { value: C(th.stone2) }, uIn: { value: C(th.inlay) }, uAcc: { value: C(th.accent) }, uR: { value: R }, uPulse: { value: 0 } };
    m.userData.u = u;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPl = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vPl; uniform float uTime, uR, uPulse; uniform vec3 uA, uB, uIn, uAcc, uMoss;
        float pl_h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 9973.1); }
        float pl_n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(pl_h(i), pl_h(i + vec2(1.0, 0.0)), f.x), mix(pl_h(i + vec2(0.0, 1.0)), pl_h(i + vec2(1.0, 1.0)), f.x), f.y); }
        float pl_line(float d, float w){ float fw = fwidth(d) + 1e-4; return 1.0 - smoothstep(w - fw, w + fw, abs(d)); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 plEm = vec3(0.0);
          { vec2 p = vPl.xz; float r = length(p); float ang = atan(p.y, p.x);
            float rw = 1.45, rr = max(r - 3.7, 0.0); float ri = floor(rr / rw), rf = fract(rr / rw);
            float circ = 6.2832 * (3.7 + (ri + 0.5) * rw); float ns = max(8.0, floor(circ / 1.65));
            float af = (ang / 6.2832 + 0.5) * ns + ri * 0.37; float si = floor(af), sf = fract(af);
            float tid = pl_h(vec2(ri, si));
            float dEdge = min(min(rf, 1.0 - rf) * rw, min(sf, 1.0 - sf) * circ / ns);
            float inner = step(r, 3.7);
            dEdge = mix(dEdge, abs(r - 3.7), inner);
            float fw = fwidth(dEdge) + 1e-4;
            float grout = 1.0 - smoothstep(0.035 - fw, 0.035 + fw, dEdge);
            float grain = pl_n(p * 3.1) * 0.5 + pl_n(p * 9.0) * 0.25;
            vec3 st = mix(uA, uB, clamp(tid * 0.55 * (1.0 - inner) + grain * 0.45 + inner * 0.15, 0.0, 1.0));
            st *= 0.9 + 0.1 * smoothstep(0.0, 0.3, dEdge);
            float moss = smoothstep(0.55, 0.8, pl_n(p * 0.35 + 7.0)) * (1.0 - inner);
            st = mix(st, mix(st * 0.4, uMoss * 0.55, moss * 0.8), grout);
            st = mix(st, st * mix(vec3(1.0), uMoss * 1.6, 0.25), moss * smoothstep(0.25, 0.0, dEdge) * 0.6);
            st *= 0.8 + 0.12 * pl_n(p * 0.22);
            // ร่องสลักวงเวทกลางลาน (สีทอง) + เส้นเรืองบาง ๆ
            float rune = pl_line(r - 3.2, 0.05) + pl_line(r - 2.55, 0.035) + pl_line(r - 1.2, 0.03) * step(0.5, fract(ang * 8.0 / 6.2832 + 0.25));
            float spokes = pl_line(fract(ang * 12.0 / 6.2832) - 0.5, 0.012 / max(r, 0.4) * 12.0) * step(1.2, r) * step(r, 2.55);
            float edge = pl_line(r - (uR + 0.15), 0.07) + pl_line(r - (uR - 0.35), 0.03);
            st = mix(st, uIn, clamp(rune + spokes + edge, 0.0, 1.0) * 0.85);
            diffuseColor.rgb *= st;
            float glow = 0.5 + 0.5 * sin(uTime * 1.4);
            plEm = uAcc * (rune * (0.35 + glow * 0.35) + spokes * 0.3 + edge * 0.25);
            plEm += uAcc * uPulse * pl_line(r - uPulse * uR, 0.5) * 2.2;
          }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += plEm;');
    };
    m.customProgramCacheKey = () => 'arplaza';
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.position.y = 0; // ผิวลาน = ระดับเท้าฮีโร่พอดี
    // ขอบลาน: ขั้นหินยกสูง
    const curbM = new THREE.MeshStandardMaterial({ color: C(th.stone2), roughness: 0.9, flatShading: true, envMapIntensity: 0.5 });
    const top = new THREE.Mesh(new THREE.RingGeometry(R + 0.55, R + 1.25, 128, 1), curbM); top.rotation.x = -Math.PI / 2; top.position.y = 0.17; top.receiveShadow = true;
    const side = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.25, R + 1.35, 0.7, 128, 1, true), curbM); side.position.y = -0.18;
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.55, R + 0.55, 0.16, 128, 1, true), curbM); inner.position.y = 0.09;
    const grp = new THREE.Group(); grp.add(mesh, top, side, inner);
    grp.userData.floorMat = m;
    return grp;
  }

  /* เสาหินโบราณ (บางต้นหัก) + คริสตัลลอยบนยอด */
  function pillars(th, R, n) {
    const grp = new THREE.Group();
    const r = rng(17);
    const stoneM = new THREE.MeshStandardMaterial({ color: C(th.stone2), roughness: 0.92, flatShading: true, envMapIntensity: 0.5 });
    const mossM = new THREE.MeshStandardMaterial({ color: C(th.grass[1]), roughness: 1, flatShading: true });
    const crysM = Mats.glow(th.accent, 2.4, { blending: THREE.NormalBlending, transparent: false });
    const ringM = Mats.glow(th.line, 1.3, { side: THREE.DoubleSide });
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.PI / n;
      const p = new THREE.Group(); p.position.set(Math.cos(a) * (R + 2.4), 0, Math.sin(a) * (R + 2.4)); p.rotation.y = -a;
      const broken = i % 3 === 1, hgt = broken ? 2.2 + r() * 1.4 : 5.2 + r() * 0.8;
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 1.7), stoneM); base.position.y = 0.27; base.castShadow = true; base.receiveShadow = true; p.add(base);
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, hgt, 10, 3), stoneM); sh.position.y = 0.55 + hgt / 2; sh.castShadow = true; p.add(sh);
      if (broken) { const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), stoneM); chunk.position.set(1.2, 0.3, 0.4); chunk.rotation.set(r() * 3, r() * 3, 0); chunk.castShadow = true; p.add(chunk); }
      else {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.4, 1.35), stoneM); cap.position.y = 0.55 + hgt + 0.2; cap.castShadow = true; p.add(cap);
        const crys = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), crysM); crys.position.y = 0.55 + hgt + 1.5; crys.scale.y = 1.7; p.add(crys);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.025, 6, 40), ringM); ring.position.y = crys.position.y; ring.rotation.x = Math.PI / 2; p.add(ring);
        p.userData = { crys, ring, y0: crys.position.y, ph: i };
      }
      const moss = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.22, 10), mossM); moss.position.y = 0.62; p.add(moss);
      grp.add(p);
    }
    grp.userData.tick = (t) => grp.children.forEach(p => { const u = p.userData; if (!u.crys) return; u.crys.rotation.y = t * 0.8 + u.ph; u.crys.position.y = u.y0 + Math.sin(t * 1.2 + u.ph) * 0.2; u.ring.rotation.z = t * 0.5 + u.ph; });
    return grp;
  }

  /* เกาะลอยฟ้าไกล ๆ มีหญ้า ต้นไม้ และน้ำตก */
  function islands(th, tGeo, tMat) {
    const grp = new THREE.Group(), r = rng(29);
    const rock = new THREE.MeshLambertMaterial({ color: C(th.rock) });
    const top = new THREE.MeshLambertMaterial({ color: C(th.grass[1]) });
    const fallM = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: Mats.time },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uTime; varying vec2 vUv; float h(float x){ return fract(sin(x * 91.7) * 4375.5); }
        void main(){ float col = floor(vUv.x * 9.0); float s = fract(vUv.y * 3.0 + uTime * (0.9 + h(col) * 0.5) + h(col) * 3.0);
          float a = (0.55 + 0.45 * smoothstep(0.2, 0.0, s)) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
          gl_FragColor = vec4(vec3(0.92, 0.97, 1.0) * 1.1, a * 0.85); }`
    });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + r() * 0.6, d = 120 + r() * 80, s = 6 + r() * 7;
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(s, s * 2.1, 8, 3), rock); body.rotation.x = Math.PI; body.position.y = -s * 1.05;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(s * 1.02, s, s * 0.28, 12), top);
      g.add(body, cap);
      const t1 = new THREE.Mesh(tGeo, tMat); t1.scale.setScalar(s * 0.22); t1.position.set(s * 0.3, s * 0.14, -s * 0.2); g.add(t1);
      if (r() > 0.4) { const t2 = new THREE.Mesh(tGeo, tMat); t2.scale.setScalar(s * 0.16); t2.position.set(-s * 0.4, s * 0.14, s * 0.3); g.add(t2); }
      if (i % 2 === 0) { const f = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.35, s * 3.2), fallM); f.position.set(0, -s * 1.5, s * 0.92); g.add(f); }
      g.position.set(Math.cos(a) * d, 40 + r() * 40, Math.sin(a) * d); g.rotation.y = r() * 6; g.userData = { b: g.position.y, ph: r() * 6 };
      grp.add(g);
    }
    grp.userData.tick = (t) => grp.children.forEach(g => { g.position.y = g.userData.b + Math.sin(t * 0.2 + g.userData.ph) * 1.2; });
    return grp;
  }

  /* ---------- ประกอบภูมิประเทศรอบพื้นที่กลาง (ใช้ทั้งสนามและห้องแต่งตัว) ---------- */
  function land(scene, id, th, o) {
    const q = Engine.quality, R = o.R, seed = o.seed || 3;
    const H = makeHeight(R, th, seed);
    scene.add(terrain(th, H, R, 650));
    scene.add(water(th));
    const tMat = foliageMat(1.6), tGeo = treeGeo(th, th.tree);
    const r = rng(seed * 101 + 7), trees = [], bushes = [], rocks = [];
    const avoid = o.avoid || (() => false);
    const okAt = (x, z, minR) => { const d = Math.hypot(x, z); if (d < minR || avoid(x, z)) return null; const y = H(x, z); return y > WATER_Y + 0.35 && y < 60 ? y : null; };
    const nT = q >= 2 ? 130 : q === 1 ? 80 : 45;
    const centers = []; for (let i = 0; i < 9; i++) { const a = r() * 6.283, d = R + 16 + r() * 70; centers.push([Math.cos(a) * d, Math.sin(a) * d]); }
    for (let i = 0; i < nT * 3 && trees.length < nT; i++) {
      let x, z;
      if (i % 3 === 0) { const a = r() * 6.283, d = R + 7 + r() * 130; x = Math.cos(a) * d; z = Math.sin(a) * d; }
      else { const c = centers[i % centers.length], a = r() * 6.283, d = Math.sqrt(r()) * 16; x = c[0] + Math.cos(a) * d; z = c[1] + Math.sin(a) * d; }
      const y = okAt(x, z, R + 6.5); if (y == null) continue;
      trees.push({ x, y: y - 0.15, z, s: 0.9 + r() * 0.9, yaw: r() * 6.283, tilt: (r() - 0.5) * 0.08, k: 0.85 + r() * 0.3 });
    }
    scene.add(scatter(tGeo, tMat, trees));
    const bMat = foliageMat(0.2), bGeo = bushGeo(th);
    for (let i = 0; i < 90 && bushes.length < (q >= 1 ? 50 : 28); i++) { const a = r() * 6.283, d = R + 2.2 + Math.pow(r(), 1.5) * 26; const x = Math.cos(a) * d, z = Math.sin(a) * d; const y = okAt(x, z, R + (o.bushMin || 2)); if (y == null) continue; bushes.push({ x, y: y - 0.05, z, s: 0.7 + r() * 0.8, yaw: r() * 6.283, k: 0.85 + r() * 0.3 }); }
    scene.add(scatter(bGeo, bMat, bushes));
    const rMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true, envMapIntensity: 0.4 }), rGeo = rockGeo(th);
    for (let i = 0; i < 80 && rocks.length < 34; i++) { const a = r() * 6.283, d = R + 2.5 + Math.pow(r(), 1.3) * 60; const x = Math.cos(a) * d, z = Math.sin(a) * d; const y = H(x, z); if (Math.hypot(x, z) < R + 2 || avoid(x, z)) continue; rocks.push({ x, y: y - 0.1, z, s: 0.35 + Math.pow(r(), 2) * 1.6, yaw: r() * 6.283, tilt: r() * 0.4, k: 0.85 + r() * 0.3 }); }
    scene.add(scatter(rGeo, rMat, rocks));
    // หญ้า + ดอกไม้
    const nG = Math.round((q >= 2 ? 22000 : q === 1 ? 10000 : 4000) * (o.grassMul || 1));
    scene.add(grass(th, H, { count: nG, rIn: R + 0.75, rOut: R + (o.grassSpan || 40), seed: seed * 31, avoid, hMul: o.grassH || 1 }));
    const fl = [], FC = th.flowers.map(C);
    for (let i = 0; i < 1400 && fl.length < (q >= 1 ? 420 : 160); i++) { const a = r() * 6.283, d = R + 1 + Math.pow(r(), 1.6) * (o.grassSpan || 40) * 0.8; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (avoid(x, z)) continue; const y = H(x, z); if (y < WATER_Y + 0.3 || fbm(x * 0.2 + 9, z * 0.2, 2) < 0.45) continue; fl.push({ x, y, z, s: 0.55 + r() * 0.45, yaw: r() * 6.283, tilt: (r() - 0.5) * 0.3, k: 1, tint: FC[Math.floor(r() * FC.length)] }); }
    scene.add(scatter(flowerGeo(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), fl));
    const isl = islands(th, tGeo, tMat); scene.add(isl);
    return { H, ticks: [isl.userData.tick] };
  }

  function lights(scene, th, shadowR, mapSize) {
    const sun = SUN(th);
    scene.add(new THREE.HemisphereLight(C(th.skyMid), C(th.grass[0]), 0.9));
    const key = new THREE.DirectionalLight(C(th.sun), 2.9);
    key.position.copy(sun).multiplyScalar(30); key.castShadow = true;
    key.shadow.mapSize.set(mapSize, mapSize);
    Object.assign(key.shadow.camera, { left: -shadowR, right: shadowR, top: shadowR, bottom: -shadowR, near: 1, far: 80 });
    key.shadow.bias = -0.0003; key.shadow.normalBias = 0.03; key.shadow.radius = 3;
    scene.add(key);
    const fill = new THREE.DirectionalLight(C(th.skyMid), 0.4); fill.position.set(-sun.x * 20, 8, -sun.z * 20); scene.add(fill);
    return key;
  }

  /* สร้างสนามประลอง · R = รัศมีสนาม */
  Wd.arena = function (themeId, R) {
    R = R || 15;
    const id = Wd.THEMES[themeId] ? themeId : 'CS', th = Wd.THEMES[id];
    const scene = new THREE.Scene(); scene.userData.theme = th;
    scene.fog = new THREE.Fog(C(th.fog), 110, 950);
    scene.add(sky(th));
    scene.environment = envFor(id, th);
    const q = Engine.quality;
    const key = lights(scene, th, R + 3, q >= 2 ? 4096 : q === 1 ? 2048 : 1024);
    const ld = land(scene, id, th, { R: R + 1.3, seed: 3 + (id.charCodeAt(0) % 5) });
    const fl = plaza(th, R); scene.add(fl);
    const pl = pillars(th, R, 8); scene.add(pl);
    const pe = petals(th, q >= 1 ? 260 : 120, R + 10, 14); scene.add(pe);
    const ticks = [pl.userData.tick].concat(ld.ticks);
    return { scene, theme: th, R, floorMat: fl.userData.floorMat, key, tick: (t) => ticks.forEach(f => f(t)) };
  };

  /* ห้องแต่งตัว/หน้าหลัก: แท่นหินกลางสวน หญ้า ดอกไม้ ต้นไม้ เนินเขา ฟ้าใส */
  Wd.hall = function (themeId) {
    const id = Wd.THEMES[themeId] ? themeId : 'CS', th = Wd.THEMES[id];
    const scene = new THREE.Scene(); scene.userData.theme = th;
    scene.fog = new THREE.Fog(C(th.fog), 70, 900);
    scene.add(sky(th));
    scene.environment = envFor(id, th);
    lights(scene, th, 4, Engine.quality >= 1 ? 2048 : 1024);
    // ไม่วางต้นไม้/หญ้าสูงบังกล้อง (กล้องอยู่ทาง +z)
    const avoid = (x, z) => z > 1.2 && Math.abs(x) < 9 + z * 0.4;
    const ld = land(scene, id, th, { R: 3.2, seed: 5 + (id.charCodeAt(0) % 5), grassMul: 0.5, grassSpan: 26, grassH: 0.6, bushMin: 6, avoid });
    const stoneM = new THREE.MeshStandardMaterial({ color: C(th.stone), roughness: 0.8, envMapIntensity: 0.6 });
    const stone2 = new THREE.MeshStandardMaterial({ color: C(th.stone2), roughness: 0.9, flatShading: true, envMapIntensity: 0.5 });
    const ped = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.68, 0.3, 64), stoneM); top.position.y = -0.15; top.receiveShadow = true; top.castShadow = true; ped.add(top);
    const step = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.25, 0.32, 12), stone2); step.position.y = -0.45; step.receiveShadow = true; ped.add(step);
    const inlay = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.022, 6, 96), new THREE.MeshStandardMaterial({ color: C(th.inlay), roughness: 0.35, metalness: 0.8, emissive: C(th.accent), emissiveIntensity: 0.35 }));
    inlay.rotation.x = Math.PI / 2; inlay.position.y = 0.005; ped.add(inlay);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.1, 64, 1, 0, Math.PI * 1.4), Mats.glow(th.accent, 1.6, { side: THREE.DoubleSide })); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.012; ped.add(ring2);
    ped.position.y = 0; // ผิวแท่น = ระดับเท้าฮีโร่พอดี
    scene.add(ped);
    const pe = petals(th, 110, 7, 6); pe.position.y = -0.5; scene.add(pe);
    return { scene, theme: th, ped, tick: (t) => { ring2.rotation.z = t * 0.4; ld.ticks.forEach(f => f(t)); } };
  };
  return Wd;
})();

/* ---- primary-arena/44-phys.js ---- */
/* ===== Phys: วัตถุจริงประกอบเอฟเฟกต์สกิล (ไม่ใช้แสงอย่างเดียว)
   เศษหิน คริสตัลแตก ลูกบาศก์ข้อมูล ปลอกกระสุน ใบไม้ ฝุ่นควัน รอยร้าวบนพื้น หนามหิน ลูกธนูปักพื้น อุกกาบาต
   ของทุกชิ้นมีแรงโน้มถ่วง เด้งพื้น หมุน ทอดเงา แล้วหดหาย/จมดินเอง
   (ฉากและของประกอบวาดด้วยโค้ดได้ ตัวละครยังเป็นโมเดลจริงเท่านั้น) ===== */
const Phys = (() => {
  const P = {};
  let root = null, theme = null;
  const V3 = () => new THREE.Vector3();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = V3(), _v = V3(), _e = new THREE.Euler(), _c = new THREE.Color();
  const UP = new THREE.Vector3(0, 1, 0), ZERO = V3(), WHITE = new THREE.Color(1, 1, 1);
  const qual = () => (typeof Engine !== 'undefined' && Engine.quality != null ? Engine.quality : 1);
  const many = (n) => Math.max(1, Math.round(n * [0.5, 0.8, 1][Math.max(0, Math.min(2, qual()))]));
  const TH = () => theme || { rock: '#8d919b', stone: '#e3dccd', stone2: '#b9ae9a', sand: '#e6d7a4', grass: ['#3f8f2c', '#6db53a', '#a9d955'], accent: '#2fc8ff' };

  /* ---------- รูปทรง/วัสดุที่ใช้ซ้ำ (สร้างครั้งเดียว ไม่ต้องทิ้ง) ---------- */
  const G = {}, M = {};
  const geo = (k, mk) => G[k] || (G[k] = mk());
  const mat = (k, mk) => M[k] || (M[k] = mk());
  function jitter(g, amt, squash) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const h = Math.sin(x * 12.99 + y * 78.23 + z * 37.72) * 43758.55, k = 1 - amt + (h - Math.floor(h)) * amt * 2;
      p.setXYZ(i, x * k, y * k * (squash || 1), z * k);
    }
    g.computeVertexNormals(); return g;
  }
  /* ให้สีของแต่ละชิ้น (instance color) เรืองแสงอ่อน ๆ ด้วย เช่น คริสตัล */
  function instGlow(m, k, key) {
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      #ifdef USE_COLOR
        totalEmissiveRadiance += vColor * ${k.toFixed(3)};
      #endif`); };
    m.customProgramCacheKey = () => key;
    return m;
  }
  /* ลูกบาศก์ข้อมูล: ตัวโลหะเข้ม ขอบ/ร่องเส้นเรืองสี */
  function cubeMat(inst, hex) {
    const m = new THREE.MeshStandardMaterial({ color: '#1c2436', roughness: 0.35, metalness: 0.6, envMapIntensity: 0.9 });
    const u = { uEdge: { value: new THREE.Color(hex || '#6dff8e').multiplyScalar(2.4) } };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;\nuniform vec3 uEdge;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 a = abs(vLoc) * 2.0; vec3 e = smoothstep(0.8, 0.92, a); float edge = clamp(e.x * e.y + e.y * e.z + e.x * e.z, 0.0, 1.0);
            vec3 gl = step(vec3(0.9), fract(vLoc * 5.0 + 0.5)); float grid = clamp(gl.x + gl.y + gl.z, 0.0, 1.0);
            ${inst ? 'vec3 ec = vColor * 2.4;' : 'vec3 ec = uEdge;'}
            totalEmissiveRadiance += ec * (edge + grid * 0.3); }`);
    };
    m.customProgramCacheKey = () => 'phcube' + (inst ? 'i' : 'u');
    return m;
  }
  const crystalMat = (hex) => mat('cry' + hex, () => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.08, metalness: 0.1, flatShading: true, emissive: hex, emissiveIntensity: 0.55, envMapIntensity: 1.6 }));
  const leafGeo = () => geo('leaf', () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.55, 0.35, 0, 1); s.quadraticCurveTo(-0.55, 0.35, 0, 0); return new THREE.ShapeGeometry(s, 4); });

  /* ---------- ชิ้นส่วนกระเด็น (InstancedMesh ใช้ซ้ำวนไป) ---------- */
  const pools = {};
  function pool(name, g, m, n, shadow) {
    const mesh = new THREE.InstancedMesh(g, m, n);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false; mesh.castShadow = !!shadow; mesh.name = 'phys_' + name;
    const bodies = [];
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < n; i++) { mesh.setMatrixAt(i, _m); mesh.setColorAt(i, _c.set(1, 1, 1)); bodies.push({ i, on: false, p: V3(), v: V3(), q: new THREE.Quaternion(), w: V3(), sc: V3() }); }
    pools[name] = { mesh, bodies, head: 0, n, dirty: true };
  }
  function initPools() {
    if (pools.rock) return;
    const sh = qual() >= 1;
    pool('rock', jitter(new THREE.IcosahedronGeometry(0.5, 0), 0.3, 0.78), new THREE.MeshStandardMaterial({ roughness: 0.92, flatShading: true, envMapIntensity: 0.5 }), many(260), sh);
    pool('shard', (() => { const g = new THREE.OctahedronGeometry(0.5, 0); g.scale(0.55, 1.7, 0.55); return g; })(),
      instGlow(new THREE.MeshStandardMaterial({ roughness: 0.08, metalness: 0.15, flatShading: true, envMapIntensity: 1.6 }), 0.45, 'phshard'), many(140), sh);
    pool('cube', new THREE.BoxGeometry(1, 1, 1), cubeMat(true), many(90), sh);
    pool('casing', (() => { const g = new THREE.CylinderGeometry(0.5, 0.5, 1, 8); return g; })(), new THREE.MeshStandardMaterial({ color: '#e2ad4a', metalness: 0.9, roughness: 0.28 }), many(50), false);
    pool('leaf', leafGeo(), instGlow(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 }), 0.12, 'phleaf'), many(110), false);
  }
  P.emit = function (name, o) {
    const pl = pools[name]; if (!pl) return null;
    const b = pl.bodies[pl.head]; pl.head = (pl.head + 1) % pl.n;
    b.on = true; b.p.copy(o.p); b.v.copy(o.v || ZERO);
    if (o.q) b.q.copy(o.q); else b.q.setFromEuler(_e.set(rnd(0, 6.28), rnd(0, 6.28), rnd(0, 6.28)));
    b.w.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(o.spin != null ? o.spin : 9);
    if (typeof o.s === 'number' || o.s == null) b.sc.setScalar(o.s || 0.2); else b.sc.copy(o.s);
    b.r = o.r != null ? o.r : Math.min(b.sc.x, b.sc.y, b.sc.z) * 0.42;
    b.life = b.max = o.life || 2.5; b.grav = o.grav != null ? o.grav : 16; b.bounce = o.bounce != null ? o.bounce : 0.35;
    b.rest = false; b.drag = o.drag || 0; b.fn = o.fn || null; b.age = 0; b.fade = o.fade || 'shrink'; b.data = o.data || null;
    pl.mesh.setColorAt(b.i, _c.set(o.color || '#ffffff')); pl.mesh.instanceColor.needsUpdate = true;
    return b;
  };
  function updPool(pl, dt) {
    const m = pl.mesh; let any = false;
    for (let j = 0; j < pl.n; j++) {
      const b = pl.bodies[j]; if (!b.on) continue;
      any = true; b.age += dt; b.life -= dt;
      if (b.fn) b.fn(b, dt);
      else if (!b.rest) {
        b.v.y -= b.grav * dt;
        if (b.drag) b.v.multiplyScalar(Math.exp(-b.drag * dt));
        b.p.addScaledVector(b.v, dt);
        const wl = b.w.length(); if (wl > 1e-3) { _q.setFromAxisAngle(_v.copy(b.w).divideScalar(wl), wl * dt); b.q.premultiply(_q); }
        if (b.p.y < b.r && b.grav > 0) {
          b.p.y = b.r;
          if (b.v.y < -1.4) { b.v.y = -b.v.y * b.bounce; b.v.x *= 0.55; b.v.z *= 0.55; b.w.multiplyScalar(0.55); }
          else { b.v.set(0, 0, 0); b.w.set(0, 0, 0); b.rest = true; }
        }
      }
      if (b.life <= 0) { b.on = false; _m.makeScale(0, 0, 0); m.setMatrixAt(b.i, _m); continue; }
      let k = 1;
      if (b.life < 0.55) { const f = b.life / 0.55; if (b.fade === 'sink') b.p.y -= dt * b.sc.y * 1.6; else k = f; }
      if (P.cam) { const dc = b.p.distanceTo(P.cam.position); if (dc < 3.2) k *= Math.max(0, (dc - 1.4) / 1.8); } // ชิ้นที่บินเข้าใกล้กล้องหดหาย ไม่บังจอ
      _s.copy(b.sc).multiplyScalar(k);
      _m.compose(b.p, b.q, _s); m.setMatrixAt(b.i, _m);
    }
    if (any || pl.dirty) { m.instanceMatrix.needsUpdate = true; pl.dirty = any; }
  }

  /* สีหินตามธีมฉาก (หินลาน + หินภูเขา คละกัน) */
  P.rockColor = (dark) => new THREE.Color(TH().stone2).lerp(_c.set(TH().rock), Math.random() * 0.7).multiplyScalar((dark ? 0.55 : 0.85) + Math.random() * 0.25);

  /* เศษหินกระเด็นจากพื้น · o: {n, speed, up, size, ring (รัศมีจุดเกิด), dir (ทิศหลัก), cone, color, dark, life} */
  P.rocks = function (pos, o) {
    o = o || {};
    const n = many(o.n || 10);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.283, rr = (o.ring || 0) * (0.6 + Math.random() * 0.5);
      const p = V3().set(pos.x + Math.cos(a) * rr, Math.max(0.05, pos.y || 0) + 0.08, pos.z + Math.sin(a) * rr);
      let dx = Math.cos(a), dz = Math.sin(a);
      if (o.dir) { const sp = o.cone == null ? 0.6 : o.cone; dx = o.dir.x + (Math.random() - 0.5) * sp * 2; dz = o.dir.z + (Math.random() - 0.5) * sp * 2; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; }
      const s = (o.size || 0.2) * rnd(0.45, 1.35), sp = (o.speed || 5) * rnd(0.45, 1.05);
      P.emit('rock', { p, v: V3().set(dx * sp, (o.up || 5) * rnd(0.55, 1.2), dz * sp), s: V3().set(s * rnd(0.8, 1.3), s * rnd(0.6, 1), s * rnd(0.8, 1.3)), color: o.color || P.rockColor(o.dark), life: (o.life || 2.6) * rnd(0.8, 1.2), spin: rnd(5, 14) });
    }
  };
  /* คริสตัลแตกกระจาย */
  P.shards = function (pos, o) {
    o = o || {};
    const n = many(o.n || 7);
    for (let k = 0; k < n; k++) {
      const v = V3().set(Math.random() - 0.5, Math.random() * 0.8 + 0.1, Math.random() - 0.5).normalize().multiplyScalar((o.speed || 5) * rnd(0.5, 1.1));
      const s = (o.size || 0.12) * rnd(0.5, 1.3);
      P.emit('shard', { p: pos, v, s: V3().set(s, s, s), color: o.color || '#9fe8ff', life: rnd(1.2, 2), spin: rnd(8, 18), bounce: 0.45 });
    }
  };
  /* ลูกบาศก์ข้อมูลแตกเป็นก้อนเล็ก */
  P.cubes = function (pos, o) {
    o = o || {};
    const n = many(o.n || 6);
    for (let k = 0; k < n; k++) {
      const v = V3().set(Math.random() - 0.5, Math.random() * 0.9 + 0.2, Math.random() - 0.5).normalize().multiplyScalar((o.speed || 4.5) * rnd(0.5, 1.1));
      P.emit('cube', { p: pos, v, s: (o.size || 0.09) * rnd(0.6, 1.3), color: o.color || '#6dff8e', life: rnd(1.4, 2.2), spin: rnd(6, 14), bounce: 0.4 });
    }
  };
  /* ปลอกกระสุนเด้งออกข้างป้อม */
  P.casing = function (pos, side) {
    const v = V3().copy(side).multiplyScalar(rnd(1.6, 2.6)); v.y = rnd(2.2, 3.4);
    P.emit('casing', { p: pos, v, s: V3().set(0.026, 0.075, 0.026), r: 0.014, life: 2.4, spin: rnd(14, 24), bounce: 0.45 });
  };

  /* ---------- ฝุ่นควัน (ก้อนนุ่ม ไม่ใช่แสง) ---------- */
  let dust = null;
  function initDust() {
    if (dust) return;
    const n = many(220);
    const base = new THREE.PlaneGeometry(1, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv);
    const mk = (k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; };
    const iPos = mk(3), iDat = mk(4), iCol = mk(3);
    g.setAttribute('iPos', iPos); g.setAttribute('iDat', iDat); g.setAttribute('iCol', iCol);
    g.instanceCount = n;
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: `attribute vec3 iPos; attribute vec4 iDat; attribute vec3 iCol; varying vec2 vUv; varying float vA; varying vec3 vC; varying float vS;
        void main(){ vUv = uv; vA = iDat.y; vC = iCol; vS = iDat.w;
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iDat.z), s = sin(iDat.z);
          vec2 o = position.xy * iDat.x; mv.xy += vec2(c * o.x - s * o.y, s * o.x + c * o.y);
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec2 vUv; varying float vA; varying vec3 vC; varying float vS;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){ if (vA < 0.004) discard;
          vec2 p = vUv - 0.5; float r = length(p) * 2.0;
          float lump = n(p * 4.0 + vS * 31.0) * 0.6 + n(p * 9.0 - vS * 17.0) * 0.4;
          float a = smoothstep(1.0, 0.3, r + (lump - 0.5) * 0.7);
          float shade = 0.72 + 0.36 * vUv.y + (lump - 0.5) * 0.2;
          gl_FragColor = vec4(vC * shade, a * vA); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.name = 'phys_dust';
    const ps = []; for (let i = 0; i < n; i++) ps.push({ on: false });
    dust = { mesh, ps, n, head: 0, iPos, iDat, iCol };
  }
  P.puff = function (p, o) {
    if (!dust) return;
    const k = dust.head; dust.head = (dust.head + 1) % dust.n;
    const q = dust.ps[k];
    q.on = true; q.x = p.x; q.y = p.y; q.z = p.z;
    q.vx = o.vx || 0; q.vy = o.vy || 0; q.vz = o.vz || 0; q.drag = o.drag == null ? 2.2 : o.drag; q.rise = o.rise == null ? 0.35 : o.rise;
    q.size = o.size || 0.8; q.grow = o.grow == null ? q.size * 1.2 : o.grow; q.life = q.max = o.life || 1.2; q.age = 0;
    q.a0 = o.alpha == null ? 0.6 : o.alpha; q.rot = rnd(0, 6.28); q.vr = rnd(-0.8, 0.8); q.seed = Math.random();
    _c.set(o.color || TH().sand).lerp(WHITE, o.light == null ? 0.25 : o.light);
    q.r = _c.r; q.g = _c.g; q.b = _c.b;
  };
  /* กลุ่มฝุ่น · o: {n, spread, size, up, out, life, alpha, color} */
  P.dust = function (pos, o) {
    o = o || {};
    const n = many(o.n || 6);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.283, r = Math.random() * (o.spread || 0.5);
      const out = (o.out || 1.2) * rnd(0.5, 1.1);
      P.puff(V3().set(pos.x + Math.cos(a) * r, Math.max(0.15, pos.y || 0) + Math.random() * 0.2, pos.z + Math.sin(a) * r),
        { vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: (o.up || 0.6) * rnd(0.5, 1.2), size: (o.size || 0.7) * rnd(0.7, 1.3), life: (o.life || 1.1) * rnd(0.8, 1.25), alpha: o.alpha, color: o.color, light: o.light, rise: o.rise });
    }
  };
  /* วงฝุ่นกระจายออกจากจุดกระแทก */
  P.dustRing = function (c, r, o) {
    o = o || {};
    const n = many(o.n || 12);
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + Math.random() * 0.4, out = (o.out || 4) * rnd(0.7, 1.1);
      P.puff(V3().set(c.x + Math.cos(a) * r, 0.25 + Math.random() * 0.15, c.z + Math.sin(a) * r),
        { vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: rnd(0.2, 0.8), size: (o.size || 0.9) * rnd(0.75, 1.25), life: (o.life || 1.3) * rnd(0.85, 1.2), alpha: o.alpha == null ? 0.65 : o.alpha, color: o.color, light: o.light, drag: 2.6 });
    }
  };
  function updDust(dt) {
    if (!dust) return;
    const P3 = dust.iPos.array, D = dust.iDat.array, Cc = dust.iCol.array;
    for (let i = 0; i < dust.n; i++) {
      const q = dust.ps[i];
      if (!q.on) { D[i * 4 + 1] = 0; continue; }
      q.life -= dt; q.age += dt;
      if (q.life <= 0) { q.on = false; D[i * 4 + 1] = 0; continue; }
      const dr = Math.exp(-q.drag * dt); q.vx *= dr; q.vz *= dr; q.vy = q.vy * dr + q.rise * dt;
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.size += q.grow * dt; q.rot += q.vr * dt;
      P3[i * 3] = q.x; P3[i * 3 + 1] = q.y; P3[i * 3 + 2] = q.z;
      let near = 1; if (P.cam) { const dx = q.x - P.cam.position.x, dy = q.y - P.cam.position.y, dz = q.z - P.cam.position.z, dc = Math.sqrt(dx * dx + dy * dy + dz * dz) - q.size * 0.5; if (dc < 3) near = Math.max(0, (dc - 0.8) / 2.2); }
      D[i * 4] = q.size; D[i * 4 + 1] = near * q.a0 * Math.min(1, q.age / 0.08) * Math.pow(Math.max(0, q.life / q.max), 1.3); D[i * 4 + 2] = q.rot; D[i * 4 + 3] = q.seed;
      Cc[i * 3] = q.r; Cc[i * 3 + 1] = q.g; Cc[i * 3 + 2] = q.b;
    }
    dust.iPos.needsUpdate = dust.iDat.needsUpdate = dust.iCol.needsUpdate = true;
  }

  /* ---------- รอยบนพื้น: รอยร้าว+หลุม / รอยไหม้ / ร่องยาว (ร้อนเรืองแล้วค่อยเย็นลง) ---------- */
  const decals = [];
  function makeDecal() {
    const u = { uA: { value: 0 }, uSeed: { value: 0 }, uKind: { value: 0 }, uHot: { value: 0 }, uCol: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() } };
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: u,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uA; uniform float uSeed; uniform float uKind; uniform float uHot; uniform vec3 uCol; uniform vec3 uGlow; varying vec2 vUv;
        float h1(float x){ return fract(sin(x * 91.345 + uSeed * 13.7) * 43758.5453); }
        float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed * 7.1) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec2 p = vUv * 2.0 - 1.0; float a = 0.0, hot = 0.0;
          if (uKind < 0.5) {
            float r = length(p), ang = atan(p.y, p.x), cr = 0.0;
            for (int k = 0; k < 10; k++) {
              float fk = float(k);
              float base = (fk + h1(fk) * 0.8) / 10.0 * 6.2832;
              float wob = (vn(vec2(r * 4.0, fk * 3.1)) - 0.5) * 0.7 + (vn(vec2(r * 12.0, fk * 7.7)) - 0.5) * 0.2;
              float d = abs(mod(ang - base - wob / max(r, 0.15) * 0.25 + 3.1416, 6.2832) - 3.1416) * r;
              float len = 0.5 + h1(fk + 20.0) * 0.48;
              float w = mix(0.05, 0.008, clamp(r / len, 0.0, 1.0));
              cr = max(cr, (1.0 - smoothstep(w * 0.35, w, d)) * step(r, len) * smoothstep(0.1, 0.22, r));
            }
            float crater = smoothstep(0.36, 0.05, r + (vn(p * 6.0) - 0.5) * 0.14);
            float rim = smoothstep(0.3, 0.38, r) * smoothstep(0.5, 0.38, r) * 0.25;
            a = max(max(cr * 0.92, crater * 0.6), rim);
            hot = max(cr * smoothstep(0.75, 0.05, r), crater * 0.8);
          } else if (uKind < 1.5) {
            float r = length(p); float nn = vn(p * 4.0) * 0.6 + vn(p * 9.0) * 0.4;
            a = smoothstep(1.0, 0.3, r + (nn - 0.5) * 0.55) * 0.7;
            hot = smoothstep(0.55, 0.0, r + (nn - 0.5) * 0.3) * 0.8;
          } else {
            float x = vUv.x; float y = p.y + (vn(vec2(x * 16.0, 1.0)) - 0.5) * 0.4;
            float w = 0.42 * smoothstep(0.0, 0.07, x) * smoothstep(1.0, 0.82, x);
            float core = 1.0 - smoothstep(w * 0.25, w * 0.55, abs(y));
            a = max(core * 0.9, (1.0 - smoothstep(w * 0.5, w, abs(y))) * 0.45);
            hot = core;
          }
          vec3 col = mix(uCol, uGlow, clamp(hot * uHot, 0.0, 1.0));
          gl_FragColor = vec4(col, a * uA); if (gl_FragColor.a < 0.004) discard; }`
    });
    const g = new THREE.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 1; mesh.visible = false; mesh.name = 'phys_decal';
    return { mesh, u, life: 0, max: 1, hot0: 0 };
  }
  /* o: {r, kind 0 ร้าว/1 ไหม้/2 ร่อง, hot (0..1), glow, life, yaw, len, w} */
  P.decal = function (pos, o) {
    o = o || {};
    if (!root) return;
    let d = decals.find(x => x.life <= 0);
    if (!d) { if (decals.length < 12) { d = makeDecal(); decals.push(d); root.add(d.mesh); } else d = decals.reduce((a, b) => (a.life < b.life ? a : b)); }
    const k = o.kind || 0;
    d.u.uKind.value = k; d.u.uSeed.value = Math.random() * 100; d.hot0 = o.hot == null ? 0.8 : o.hot;
    d.u.uCol.value.set(o.col || TH().rock).multiplyScalar(k === 1 ? 0.16 : 0.22);
    d.u.uGlow.value.set(o.glow || '#ff8a3a').multiplyScalar(2.6);
    d.life = d.max = o.life || 4;
    const mesh = d.mesh; mesh.visible = true; mesh.rotation.set(0, 0, 0);
    if (k === 2) {
      const len = o.len || 4, yaw = o.yaw || 0, w = o.w || 0.8;
      mesh.scale.set(len / 2, 1, w / 2); mesh.rotation.y = yaw - Math.PI / 2;
      mesh.position.set(pos.x + Math.sin(yaw) * len / 2, 0.012, pos.z + Math.cos(yaw) * len / 2);
    } else {
      const r = o.r || 2; mesh.scale.set(r, 1, r); mesh.rotation.y = Math.random() * 6.283; mesh.position.set(pos.x, 0.012, pos.z);
    }
  };
  function updDecals(dt) {
    decals.forEach(d => {
      if (d.life <= 0) { d.mesh.visible = false; return; }
      d.life -= dt; const age = d.max - d.life;
      d.u.uA.value = Math.min(1, age / 0.06) * Math.min(1, d.life / 1.0);
      d.u.uHot.value = d.hot0 * Math.exp(-age * 1.4);
    });
  }

  /* ---------- หนามหินพุ่งจากพื้น ---------- */
  const spikes = [];
  function spikeGeo() { return geo('spike', () => { const g = new THREE.ConeGeometry(0.5, 1, 6, 3); g.translate(0, 0.5, 0); return jitter(g, 0.22); }); }
  /* o: {h, r, delay, hold, out:{x,z} ทิศเอียงออก, tilt} */
  P.spike = function (pos, o) {
    o = o || {};
    if (!root) return;
    let s = spikes.find(x => !x.on);
    if (!s) {
      if (spikes.length >= 30) return;
      const m = new THREE.Mesh(spikeGeo(), mat('spikeM', () => new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true, envMapIntensity: 0.5 })));
      m.castShadow = qual() >= 1; m.receiveShadow = true; m.visible = false; root.add(m);
      s = { m }; spikes.push(s);
    }
    const h = o.h || 1.4, r = o.r || 0.45, t = o.tilt == null ? 0.35 : o.tilt, out = o.out || { x: 0, z: 0 };
    s.on = true; s.t = -(o.delay || 0); s.h = h; s.hold = o.hold || 1.1; s.pos = V3().copy(pos); s.started = false;
    s.m.scale.set(r * rnd(0.8, 1.2), h, r * rnd(0.8, 1.2)); s.m.rotation.set(out.z * t, Math.random() * 6.283, -out.x * t);
    s.m.position.set(pos.x, -h, pos.z); s.m.visible = false;
    M.spikeM.color.set(TH().rock).lerp(_c.set(TH().stone2), 0.35).multiplyScalar(0.8);
  };
  function updSpikes(dt) {
    spikes.forEach(s => {
      if (!s.on) return;
      s.t += dt; if (s.t < 0) return;
      if (!s.started) { s.started = true; s.m.visible = true; P.rocks(s.pos, { n: 3, speed: 3, up: 6, size: 0.16 }); P.dust(s.pos, { n: 2, size: 0.6 }); }
      const rise = 0.14, t = s.t;
      let k;
      if (t < rise) { const x = t / rise; k = 1 + 0.12 * Math.sin(x * Math.PI) - Math.pow(1 - x, 3); }
      else if (t < rise + s.hold) k = 1;
      else k = Math.max(0, 1 - (t - rise - s.hold) / 0.4);
      s.m.position.y = -s.h * (1 - Math.min(1.12, k));
      if (t > rise + s.hold + 0.4) { s.on = false; s.m.visible = false; }
    });
  }

  /* ---------- ของชิ้นเดี่ยว: ปักพื้นแล้วจม / หลุดร่วงตามแรงโน้มถ่วง / แอนิเมชันทั่วไป ---------- */
  const kept = [], loose = [], anims = [];
  /* ของปักพื้น (ลูกธนู หอก ดาบเงา) ค้างไว้ life วินาที แล้วจมดิน */
  P.stick = function (obj, o) {
    o = o || {};
    if (obj.parent !== root) { obj.updateMatrixWorld(true); const w = obj.matrixWorld.clone(); root.add(obj); obj.matrix.copy(w); obj.matrix.decompose(obj.position, obj.quaternion, obj.scale); }
    kept.push({ obj, life: o.life || 2.2, sink: o.sink || 0.6, wob: o.wobble == null ? 0.12 : o.wobble, t: 0, q0: obj.quaternion.clone(), ax: V3().set(Math.random() - 0.5, 0, Math.random() - 0.5).normalize(), onEnd: o.onEnd });
  };
  /* ของหลุดร่วง (แผ่นโล่ บล็อกกำแพง) · o: {v, w, life, r, bounce} */
  P.loose = function (obj, o) {
    o = o || {};
    if (obj.parent !== root) { obj.updateMatrixWorld(true); const w = obj.matrixWorld.clone(); root.add(obj); w.decompose(obj.position, obj.quaternion, obj.scale); }
    loose.push({ obj, v: V3().copy(o.v || ZERO), w: V3().copy(o.w || ZERO), life: o.life || 1.6, max: o.life || 1.6, r: o.r || 0.15, bounce: o.bounce == null ? 0.3 : o.bounce, s0: obj.scale.clone(), onEnd: o.onEnd });
  };
  P.anim = (o) => anims.push(o);
  function updObjs(dt) {
    for (let i = kept.length - 1; i >= 0; i--) {
      const k = kept[i]; k.t += dt;
      if (k.t < 0.35 && k.wob) { _q.setFromAxisAngle(k.ax, Math.sin(k.t * 40) * k.wob * (1 - k.t / 0.35)); k.obj.quaternion.copy(k.q0).multiply(_q); }
      if (k.t > k.life) k.obj.position.y -= dt * k.sink * 2.2;
      if (k.t > k.life + 0.5) { root.remove(k.obj); k.onEnd && k.onEnd(); kept.splice(i, 1); }
    }
    for (let i = loose.length - 1; i >= 0; i--) {
      const L = loose[i], o = L.obj; L.life -= dt;
      L.v.y -= 16 * dt; o.position.addScaledVector(L.v, dt);
      const wl = L.w.length(); if (wl > 1e-3) { _q.setFromAxisAngle(_v.copy(L.w).divideScalar(wl), wl * dt); o.quaternion.premultiply(_q); }
      if (o.position.y < L.r) { o.position.y = L.r; if (L.v.y < -1.4) { L.v.y *= -L.bounce; L.v.x *= 0.6; L.v.z *= 0.6; L.w.multiplyScalar(0.5); } else { L.v.set(0, 0, 0); L.w.multiplyScalar(0.8); } }
      if (L.life < 0.45) o.scale.copy(L.s0).multiplyScalar(Math.max(0.001, L.life / 0.45));
      if (L.life <= 0) { root.remove(o); L.onEnd && L.onEnd(); loose.splice(i, 1); }
    }
    for (let i = anims.length - 1; i >= 0; i--) { let keep = true; try { keep = anims[i].update(dt); } catch (e) { console.error(e); keep = false; } if (keep === false) anims.splice(i, 1); }
  }

  /* ---------- ชุดผลกระทบสำเร็จรูป ---------- */
  /* แรงกระแทกพื้น: รอยร้าว + หินกระเด็น + วงฝุ่น · o: {r, rocks, dust, crack, hot, glow, speed, up, size, dark} */
  P.impact = function (pos, o) {
    o = o || {};
    const r = o.r || 3;
    if (o.crack !== false) P.decal(pos, { r, kind: 0, hot: o.hot == null ? 0.9 : o.hot, glow: o.glow, life: o.life || 4.5 });
    P.rocks(pos, { n: o.rocks || 14, speed: o.speed || r * 1.8, up: o.up || 6, size: o.size || 0.2, ring: r * 0.18, dark: o.dark });
    P.dustRing(pos, r * 0.25, { n: o.dust || 12, out: r * 1.2, size: o.dsize || 0.95, color: o.dcol, light: o.light });
  };
  /* ใบไม้หมุนวนขึ้นรอบตัว (ฟื้นพลัง) */
  P.leaves = function (c, o) {
    o = o || {};
    const n = many(o.n || 16), cols = o.colors || TH().grass.concat(['#9be36a']);
    for (let k = 0; k < n; k++) {
      const a0 = Math.random() * 6.283, r0 = rnd(0.6, 1.1), y0 = rnd(0.05, 0.5), sp = rnd(2.2, 3.6), up = rnd(1.0, 1.8), sz = rnd(0.12, 0.2);
      P.emit('leaf', {
        p: V3().set(c.x, y0, c.z), s: sz, color: cols[k % cols.length], life: rnd(1.4, 2.0), spin: 0,
        fn: (b, dt) => { const a = a0 + b.age * sp, r = r0 * Math.max(0.25, 1 - b.age * 0.35); b.p.set(c.x + Math.cos(a) * r, y0 + b.age * up, c.z + Math.sin(a) * r); _e.set(b.age * 6 + a0, a, b.age * 3); b.q.setFromEuler(_e); }
      });
    }
  };
  /* ต้นกล้าโผล่จากพื้นรอบเท้า (ฟื้นพลัง) */
  P.sprouts = function (c, o) {
    o = o || {};
    const n = many(o.n || 10), cols = TH().grass;
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + Math.random() * 0.4, r = rnd(0.55, 1.05), x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r, sz = rnd(0.16, 0.28), dl = Math.random() * 0.25;
      [-1, 1].forEach(sd => {
        const q = new THREE.Quaternion().setFromEuler(_e.set(0, a + sd * 0.9, sd * 0.75, 'YXZ'));
        P.emit('leaf', {
          p: V3().set(x, 0.01, z), q, s: 0.001, color: cols[(k + (sd > 0 ? 1 : 0)) % cols.length], life: 2.2, spin: 0,
          fn: (b) => { const g = Math.max(0, Math.min(1, (b.age - dl) / 0.35)); const e = 1 - Math.pow(1 - g, 3); b.sc.setScalar(sz * (e + Math.sin(g * Math.PI) * 0.15) + 0.001); }
        });
      });
    }
  };

  /* ---------- โมเดลของประกอบ ---------- */
  function stdM(k, o) { return mat(k, () => new THREE.MeshStandardMaterial(o)); }
  /* ลูกธนูจริง: ด้ามไม้ หัวโลหะ ขนหางสีตามฮีโร่ (หัวชี้ +Z) */
  P.arrow = function (col, scale) {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(geo('arShaft', () => { const x = new THREE.CylinderGeometry(0.012, 0.012, 0.74, 6); x.rotateX(Math.PI / 2); return x; }), stdM('arWood', { color: '#8b5e34', roughness: 0.75 }));
    const head = new THREE.Mesh(geo('arHead', () => { const x = new THREE.ConeGeometry(0.034, 0.12, 6); x.rotateX(Math.PI / 2); x.translate(0, 0, 0.42); return x; }), stdM('arMetal', { color: '#d7dde6', metalness: 0.85, roughness: 0.26 }));
    g.add(shaft, head);
    const fm = mat('arFl' + col, () => new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: 0.6, emissive: col, emissiveIntensity: 0.3 }));
    const fg = geo('arFlG', () => { const x = new THREE.PlaneGeometry(0.035, 0.14); x.rotateX(Math.PI / 2); x.translate(0, 0.022, -0.3); return x; });
    for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(fg, fm); f.rotation.z = k * 2.094; g.add(f); }
    g.traverse(o => { if (o.isMesh) o.castShadow = qual() >= 1; });
    g.scale.setScalar(scale || 1);
    return g;
  };
  /* หินอุกกาบาต: เปลือกหินเข้ม มีแกนลาวาเรืองโผล่ตามร่อง */
  /* หินอุกกาบาต: เปลือกหินเข้มอมสีธาตุ แกนเรืองใหญ่กว่าเปลือกเล็กน้อยเป็นรัศมีรอบก้อน (ไม่โผล่เป็นรูตา/ปาก) · col = สีแกน */
  P.meteor = function (size, col) {
    col = col || '#ff7a2e';
    const g = new THREE.Group();
    const shell = new THREE.Color(col).lerp(_c.set('#14182a'), 0.78);
    const rock = new THREE.Mesh(geo('meteor', () => jitter(new THREE.IcosahedronGeometry(1, 1), 0.28)), stdM('meteorM' + col, { color: shell, roughness: 0.9, flatShading: true, emissive: col, emissiveIntensity: 0.35 }));
    const halo = new THREE.Mesh(geo('meteorHalo', () => new THREE.SphereGeometry(1.4, 16, 12)), mat('meteorHaloM' + col, () => new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(col).multiplyScalar(2.2) } },
      vertexShader: `varying float vF; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; varying float vF; void main(){ float a = pow(clamp(vF, 0.0, 1.0), 2.4); gl_FragColor = vec4(uC * a, a); }` })));
    rock.castShadow = qual() >= 1; g.add(halo, rock); g.userData.halo = halo; g.scale.setScalar(size);
    return g;
  };
  /* หัวกระสุนพลังคริสตัล (ชี้ +Z) */
  P.crystalBolt = function (col, size) {
    const g = new THREE.Group();
    const c = new THREE.Mesh(geo('bolt', () => { const x = new THREE.OctahedronGeometry(1, 0); x.scale(0.42, 0.42, 1.5); return x; }), crystalMat(col));
    c.scale.setScalar(size * 1.25); g.add(c);
    const halo = new THREE.Mesh(geo('boltHalo', () => new THREE.SphereGeometry(1, 10, 8)), mat('halo' + col, () => Mats.glow(col, 1.1)));
    halo.scale.setScalar(size * 1.5); g.add(halo);
    g.userData.spinObj = c;
    return g;
  };
  /* ลูกบาศก์ข้อมูล (แพ็กเก็ต) */
  P.packet = function (col, size) {
    const m = new THREE.Mesh(geo('pkt', () => new THREE.BoxGeometry(1, 1, 1)), mat('pktM' + col, () => cubeMat(false, col)));
    m.scale.setScalar(size * 1.7); m.castShadow = qual() >= 1;
    return m;
  };
  /* หัวกระสุนโลหะ + เส้นแสงสั้น ๆ ด้านหลัง (ชี้ +Z) */
  P.bullet = function (col) {
    const g = new THREE.Group();
    const slug = new THREE.Mesh(geo('slug', () => { const x = new THREE.CapsuleGeometry(0.035, 0.1, 3, 8); x.rotateX(Math.PI / 2); return x; }), stdM('slugM', { color: '#c9a85a', metalness: 0.9, roughness: 0.25 }));
    const tr = new THREE.Mesh(geo('tracer', () => { const x = new THREE.CylinderGeometry(0.012, 0.004, 0.6, 6); x.rotateX(Math.PI / 2); x.translate(0, 0, -0.36); return x; }), mat('tr' + col, () => Mats.glow(col, 2.2)));
    g.add(slug, tr);
    return g;
  };
  /* กระสุนตามชนิด › {obj, align (หันตามทาง), tick, hit, keep (ปักพื้นได้), spark} */
  P.proj = function (kind, col, size) {
    size = size || 0.16;
    if (kind === 'arrow') {
      const sc = size >= 0.28 ? 1.7 : size >= 0.2 ? 1.25 : 1.05;
      return { obj: P.arrow(col, sc), align: true, keep: true, spark: 0.35, sparkSize: 0.12,
        hit: (p, v, ground) => { if (!ground) P.rocks(p, { n: 2, speed: 2, up: 3, size: 0.05, color: '#8b5e34' }); else P.dust(p, { n: 1, size: 0.35, life: 0.7 }); } };
    }
    if (kind === 'meteor') {
      const m = P.meteor(size * 1.25, col);
      return { obj: m, align: false, spark: 1, sparkCol: col, sparkSize: size * 1.4,
        tick: (grp, v, dt) => { m.rotation.x += dt * 3; m.rotation.z += dt * 2; if (Math.random() < 0.45) P.puff(grp.position, { size: size * 1.1, grow: size * 1.6, life: 0.5, alpha: 0.3, color: '#b9c3d8', light: 0.4, rise: 0.3, drag: 1.5 }); },
        hit: (p) => P.impact(p, { r: 2.8, rocks: 12, dust: 10, hot: 1, glow: col, dark: true, light: 0.3, size: 0.18 }) };
    }
    if (kind === 'packet') {
      const m = P.packet(col, size);
      const ax = V3().set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      return { obj: m, align: false, spark: 1, sparkSize: size * 1.3, tick: (grp, v, dt) => m.rotateOnAxis(ax, dt * 9), hit: (p) => P.cubes(p, { n: 6, color: col, size: size * 0.55 }) };
    }
    if (kind === 'bullet') return { obj: P.bullet(col), align: true, spark: 0.25, sparkSize: 0.08, hit: (p) => P.rocks(p, { n: 2, speed: 2.5, up: 2.5, size: 0.045, color: '#b8bcc6' }) };
    const b = P.crystalBolt(col, size);
    return { obj: b, align: true, spark: 0.8, sparkSize: size * 1.3, tick: (grp, v, dt) => { b.userData.spinObj.rotation.z += dt * 12; }, hit: (p) => P.shards(p, { n: size > 0.2 ? 10 : 6, color: col, size: size * 0.7 }) };
  };

  /* ป้อมปืนช่าง (ขาตั้งสามขา หัวป้อม ลำกล้องคู่ ตาเซนเซอร์) หันหัวเองได้ */
  P.turretModel = function () {
    const g = new THREE.Group();
    const white = stdM('tuW', { color: '#eef2f7', roughness: 0.42, metalness: 0.05 }), orange = stdM('tuO', { color: '#ff8a1f', roughness: 0.5 }), dark = stdM('tuD', { color: '#3a4152', roughness: 0.4, metalness: 0.7 });
    const legG = geo('tuLeg', () => { const x = new THREE.CylinderGeometry(0.03, 0.04, 0.8, 6); x.translate(0, -0.4, 0); return x; });
    for (let k = 0; k < 3; k++) { const L = new THREE.Mesh(legG, dark); L.position.y = 0.6; L.rotation.set(0.5, k * 2.094 + 0.5, 0, 'YXZ'); g.add(L); }
    const hub = new THREE.Mesh(geo('tuHub', () => new THREE.CylinderGeometry(0.15, 0.19, 0.16, 10)), orange); hub.position.y = 0.6; g.add(hub);
    const head = new THREE.Group(); head.position.y = 0.8; g.add(head);
    // หัวป้อมทรงโดมสีส้มมีเกราะหน้าเอียง ข้างเป็นแผ่นเกราะเข้ม แถบไฟฟ้าเรืองฟ้า (ไม่เป็นกล่องขาวเหมือนกล้อง)
    const body = new THREE.Mesh(geo('tuDome', () => { const x = new THREE.SphereGeometry(0.24, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); x.scale(1, 0.85, 1.1); return x; }), orange); body.position.y = -0.06; head.add(body);
    const base = new THREE.Mesh(geo('tuBase', () => new THREE.CylinderGeometry(0.25, 0.22, 0.08, 14)), dark); base.position.y = -0.09; head.add(base);
    const plate = new THREE.Mesh(geo('tuPlate', () => new THREE.BoxGeometry(0.34, 0.16, 0.05)), white); plate.position.set(0, 0.0, 0.2); plate.rotation.x = -0.45; head.add(plate);
    const sideG = geo('tuSide', () => new THREE.BoxGeometry(0.05, 0.16, 0.26));
    [-1, 1].forEach(s => { const p = new THREE.Mesh(sideG, dark); p.position.set(s * 0.25, 0.0, 0); head.add(p); });
    const strip = new THREE.Mesh(geo('tuStrip', () => new THREE.TorusGeometry(0.245, 0.012, 6, 28)), mat('tuStripM', () => new THREE.MeshBasicMaterial({ color: new THREE.Color('#38e8ff').multiplyScalar(2.2) }))); strip.rotation.x = Math.PI / 2; strip.position.y = -0.05; head.add(strip);
    const box = new THREE.Mesh(geo('tuAmmo', () => new THREE.BoxGeometry(0.13, 0.12, 0.16)), dark); box.position.set(-0.33, -0.02, -0.06); head.add(box);
    const barG = geo('tuBar', () => { const x = new THREE.CylinderGeometry(0.028, 0.032, 0.42, 8); x.rotateX(Math.PI / 2); x.translate(0, 0, 0.21); return x; });
    const flashG = geo('tuFl', () => { const x = new THREE.ConeGeometry(0.07, 0.22, 7); x.rotateX(-Math.PI / 2); x.translate(0, 0, 0.11); return x; });
    const barrels = [-0.08, 0.08].map(x => {
      const b = new THREE.Group(); b.position.set(x, 0.02, 0.14); head.add(b);
      const tube = new THREE.Mesh(barG, dark); b.add(tube);
      const fl = new THREE.Mesh(flashG, mat('tuFlM', () => Mats.glow('#ffcf6a', 3))); fl.position.z = 0.43; fl.visible = false; b.add(fl);
      return { g: b, fl, z0: 0.14, kick: 0 };
    });
    const lens = new THREE.Mesh(geo('tuLens', () => new THREE.SphereGeometry(0.04, 10, 8)), mat('tuLensM', () => new THREE.MeshBasicMaterial({ color: new THREE.Color('#38e8ff').multiplyScalar(2.5) }))); lens.position.set(0, 0.09, 0.18); head.add(lens);
    g.traverse(o => { if (o.isMesh && o !== lens && o.material.blending !== THREE.AdditiveBlending) o.castShadow = qual() >= 1; });
    return { g, head, barrels };
  };
  /* บล็อกกำแพงต้นแบบ (หินตัดเป็นก้อน คละสี) */
  /* หินต้นแบบ: เนื้อหินเข้มคละสี + ร่องรอยต่อเรืองทองบาง ๆ วิ่งเป็นจังหวะ (ดูเป็นกำแพงพลังงาน ไม่ใช่กล่องเทาเรียบ) */
  function protoStoneMat(tone) {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color('#a39a90').lerp(new THREE.Color(TH().rock), 0.3).multiplyScalar(0.72 + tone * 0.12), roughness: 0.96, flatShading: true, envMapIntensity: 0.18 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = Mats.time;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;\nuniform float uTime;\nfloat sh3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat sn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(sh3(i), sh3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(sh3(i + vec3(0.0, 1.0, 0.0)), sh3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y), mix(mix(sh3(i + vec3(0.0, 0.0, 1.0)), sh3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(sh3(i + vec3(0.0, 1.0, 1.0)), sh3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }')
        .replace('#include <color_fragment>', '#include <color_fragment>\n{ float g = sn3(vLoc * 6.0) * 0.6 + sn3(vLoc * 17.0) * 0.4; diffuseColor.rgb *= 0.62 + 0.55 * g - step(0.8, sn3(vLoc * 31.0)) * 0.12; }')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 d = 0.5 - abs(vLoc); float lo = min(d.x, min(d.y, d.z)), hi = max(d.x, max(d.y, d.z)), mid = d.x + d.y + d.z - lo - hi;
            float edge = smoothstep(0.055, 0.0, mid);
            float run = pow(max(0.5 + 0.5 * sin((vLoc.x + vLoc.y) * 9.0 - uTime * 5.0), 0.0), 6.0);
            totalEmissiveRadiance += vec3(1.0, 0.72, 0.22) * edge * (0.55 + 1.6 * run); }`);
    };
    m.customProgramCacheKey = () => 'phproto';
    return m;
  }
  P.block = function (w, h, d, tone) {
    const m = new THREE.Mesh(geo('blk', () => jitter(new THREE.BoxGeometry(1, 1, 1, 3, 3, 2), 0.035)), mat('blkP' + tone + TH().stone2, () => protoStoneMat(tone)));
    m.scale.set(w, h, d); m.castShadow = qual() >= 1; m.receiveShadow = true;
    return m;
  };
  /* หอกเวกเตอร์ (ชี้ +Z) */
  P.lance = function (col) {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(geo('lnShaft', () => { const x = new THREE.CylinderGeometry(0.035, 0.035, 2.0, 8); x.rotateX(Math.PI / 2); return x; }), stdM('lnSh', { color: '#e9edf5', metalness: 0.8, roughness: 0.25 }));
    const head = new THREE.Mesh(geo('lnHead', () => { const x = new THREE.OctahedronGeometry(1, 0); x.scale(0.16, 0.16, 0.6); x.translate(0, 0, 1.5); return x; }), crystalMat(col));
    const guard = new THREE.Mesh(geo('lnGuard', () => { const x = new THREE.TorusGeometry(0.12, 0.025, 6, 20); x.translate(0, 0, 0); return x; }), stdM('lnG', { color: '#ffd34f', metalness: 0.9, roughness: 0.2 }));
    guard.position.z = 0.85;
    const tail = new THREE.Mesh(geo('lnTail', () => { const x = new THREE.ConeGeometry(0.09, 0.3, 4); x.rotateX(-Math.PI / 2); x.translate(0, 0, -1.1); return x; }), crystalMat(col));
    g.add(shaft, head, guard, tail);
    g.traverse(o => { if (o.isMesh) o.castShadow = qual() >= 1; });
    return g;
  };
  /* อัญมณีลอย (เลขจำนวนเฉพาะ › คริติคอล) */
  /* แท่งน้ำแข็งงอกจากพื้นล้อมเป้า (แช่แข็ง) ค้าง hold วินาที แล้วแตกเป็นเกล็ด · o: {n, r, h, hold} */
  P.ice = function (c, o) {
    o = o || {};
    if (!root) return;
    const n = o.n || 7, cm = crystalMat('#bfefff'), g = geo('icePr', () => { const x = new THREE.OctahedronGeometry(1, 0); x.scale(0.32, 1, 0.32); x.translate(0, 0.6, 0); return x; });
    const parts = [];
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + Math.random() * 0.5, r = (o.r || 0.55) * rnd(0.7, 1.1), h = (o.h || 1.1) * rnd(0.6, 1.15);
      const m = new THREE.Mesh(g, cm); m.castShadow = qual() >= 1;
      m.position.set(c.x + Math.cos(a) * r, 0, c.z + Math.sin(a) * r);
      m.rotation.set(Math.sin(a) * 0.45, Math.random() * 6.283, -Math.cos(a) * 0.45, 'YXZ');
      m.scale.set(0.001, 0.001, 0.001); root.add(m); parts.push({ m, h, w: rnd(0.35, 0.55), d: k * 0.015 });
    }
    P.decal(c, { kind: 0, r: (o.r || 0.55) * 2.4, hot: 0.5, glow: '#bfefff', col: '#dff6ff', life: (o.hold || 1.1) + 1 });
    let t = 0; const hold = o.hold || 1.1;
    P.anim({
      update(dt) {
        t += dt;
        parts.forEach(p => { const k = Math.min(1, Math.max(0, (t - p.d) / 0.12)); const e = 1 - Math.pow(1 - k, 3); p.m.scale.set(p.w * e + 0.001, p.h * e + 0.001, p.w * e + 0.001); });
        if (t >= hold) {
          parts.forEach(p => { const wp = p.m.position.clone(); wp.y = p.h * 0.5; P.shards(wp, { n: 3, color: '#cfefff', size: 0.09, speed: 3.5 }); root.remove(p.m); });
          P.dust(c, { n: 3, size: 0.55, color: '#e8f8ff', light: 1, out: 1.2 });
          return false;
        }
        return true;
      }
    });
  };

  P.gem = function (col) {
    const m = new THREE.Mesh(geo('gem', () => { const x = new THREE.OctahedronGeometry(0.13, 0); x.scale(1, 1.6, 1); return x; }), crystalMat(col));
    m.castShadow = qual() >= 1;
    return m;
  };

  /* ---------- วงจรชีวิต ---------- */
  P.attach = function (sc) {
    initPools(); initDust();
    theme = (sc.userData && sc.userData.theme) || theme;
    if (root && root.parent) root.parent.remove(root);
    root = new THREE.Group(); root.name = 'phys'; sc.add(root);
    Object.values(pools).forEach(pl => root.add(pl.mesh));
    root.add(dust.mesh);
    decals.length = 0; spikes.length = 0;
    P.clear();
  };
  P.clear = function () {
    Object.values(pools).forEach(pl => { pl.bodies.forEach(b => { if (b.on) { b.on = false; _m.makeScale(0, 0, 0); pl.mesh.setMatrixAt(b.i, _m); } }); pl.dirty = true; });
    if (dust) dust.ps.forEach(q => q.on = false);
    decals.forEach(d => { d.life = 0; d.mesh.visible = false; });
    spikes.forEach(s => { s.on = false; s.m.visible = false; });
    kept.forEach(k => root && root.remove(k.obj)); loose.forEach(l => root && root.remove(l.obj));
    kept.length = 0; loose.length = 0; anims.length = 0;
  };
  P.update = function (dt) {
    if (!root) return;
    Object.values(pools).forEach(pl => updPool(pl, dt));
    updDust(dt); updDecals(dt); updSpikes(dt); updObjs(dt);
  };
  P.root = () => root;
  return P;
})();

/* ---- primary-arena/45-vfx.js ---- */
/* ===== VFX: ประกายไฟ คลื่นกระแทก รอยฟัน กระสุน ห่าธนู ออร่า แสงตามอาวุธ ตัวเลขดาเมจ
   แสงเรือง (additive + bloom) ไม่มีเส้นขอบหนา · วัตถุจริงประกอบ (หิน ฝุ่น รอยร้าว ลูกธนู ฯลฯ) อยู่ใน Phys ===== */
const Vfx = (() => {
  const V = {};
  let scene = null, root = null, camera = null;
  const live = []; // {update(dt) › false = จบ}
  const MAXP = 2200;
  let pts = null, pPos, pCol, pSize, pAlpha, pData = [], pHead = 0;

  function makePoints() {
    const g = new THREE.BufferGeometry();
    pPos = new Float32Array(MAXP * 3); pCol = new Float32Array(MAXP * 3); pSize = new Float32Array(MAXP); pAlpha = new Float32Array(MAXP);
    g.setAttribute('position', new THREE.BufferAttribute(pPos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aCol', new THREE.BufferAttribute(pCol, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(pAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uScale: { value: 1 } },
      vertexShader: `attribute vec3 aCol; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC = aCol; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale * (300.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = smoothstep(0.5, 0.0, r); a = a * a * (0.6 + 0.4 * smoothstep(0.25, 0.0, r) * 2.0); gl_FragColor = vec4(vC * a * vA, a * vA); }`
    });
    pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5;
    for (let i = 0; i < MAXP; i++) pData.push({ life: 0 });
  }

  V.attach = function (sc, cam) {
    if (!pts) makePoints();
    scene = sc; camera = cam; Phys.cam = cam;
    if (root && root.parent) root.parent.remove(root);
    root = new THREE.Group(); root.name = 'vfx'; sc.add(root); root.add(pts);
    live.length = 0; pData.forEach(p => p.life = 0);
    Phys.attach(sc);
  };
  V.camera = (c) => { camera = c; Phys.cam = c; };

  /* ---------- อนุภาค ---------- */
  const tmpC = new THREE.Color(), UPV = new THREE.Vector3(0, 1, 0);
  V.spark = function (pos, vel, col, size, life, grav, drag) {
    const i = pHead; pHead = (pHead + 1) % MAXP;
    const p = pData[i];
    p.x = pos.x; p.y = pos.y; p.z = pos.z; p.vx = vel.x; p.vy = vel.y; p.vz = vel.z;
    tmpC.set(col); p.r = tmpC.r * 2.2; p.g = tmpC.g * 2.2; p.b = tmpC.b * 2.2;
    p.size = size; p.life = life; p.max = life; p.grav = grav || 0; p.drag = drag == null ? 1.6 : drag;
  };
  V.burst = function (pos, o) {
    o = o || {};
    const n = o.n || 24, sp = o.speed || 5, col = o.color || '#38e8ff', col2 = o.color2 || col;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, b = (Math.random() - (o.up ? 0.1 : 0.5)) * Math.PI * (o.flat ? 0.15 : 0.9);
      const s = sp * (0.35 + Math.random() * 0.75);
      V.spark(pos, { x: Math.cos(a) * Math.cos(b) * s, y: Math.sin(b) * s + (o.up || 0), z: Math.sin(a) * Math.cos(b) * s },
        Math.random() < 0.5 ? col : col2, (o.size || 0.28) * (0.5 + Math.random()), (o.life || 0.55) * (0.6 + Math.random() * 0.6), o.grav == null ? 6 : o.grav, o.drag);
    }
  };
  function updParticles(dt) {
    for (let i = 0; i < MAXP; i++) {
      const p = pData[i];
      if (p.life <= 0) { pAlpha[i] = 0; continue; }
      p.life -= dt;
      const dr = Math.exp(-p.drag * dt);
      p.vx *= dr; p.vy = p.vy * dr - p.grav * dt; p.vz *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.3; }
      const k = Math.max(0, p.life / p.max);
      pPos[i * 3] = p.x; pPos[i * 3 + 1] = p.y; pPos[i * 3 + 2] = p.z;
      pCol[i * 3] = p.r; pCol[i * 3 + 1] = p.g; pCol[i * 3 + 2] = p.b;
      pSize[i] = p.size * (0.4 + k * 0.6); pAlpha[i] = Math.min(1, k * 1.6);
    }
    const g = pts.geometry;
    g.attributes.position.needsUpdate = g.attributes.aCol.needsUpdate = g.attributes.aSize.needsUpdate = g.attributes.aAlpha.needsUpdate = true;
  }

  /* ---------- วัสดุแสงไล่จาง ---------- */
  function fadeMat(hex, k, opts) {
    return new THREE.ShaderMaterial(Object.assign({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(hex).multiplyScalar(k || 2.5) }, uA: { value: 1 }, uT: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; uniform float uT; varying vec2 vUv;
        void main(){ float edge = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.6, vUv.y); float sweep = smoothstep(uT - 0.6, uT, vUv.x) * step(vUv.x, uT + 0.02);
          float a = edge * sweep * uA; gl_FragColor = vec4(uC * a, a); }`
    }, opts || {}));
  }

  /* รอยฟันโค้ง: ring segment รอบตัวผู้โจมตี หมุนตามทิศหน้า */
  V.slash = function (origin, yaw, o) {
    o = o || {};
    const r = o.radius || 1.4, w = o.width || 0.55, arc = o.arc || 2.3;
    const g = new THREE.RingGeometry(r - w, r, 40, 1, -arc / 2, arc);
    // uv ของ RingGeometry: ทำใหม่ให้ x = ตามแนวโค้ง y = ตามรัศมี
    const pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); const a = Math.atan2(y, x); const rr = Math.hypot(x, y); uv.setXY(i, (a + arc / 2) / arc, (rr - (r - w)) / w); }
    const m = fadeMat(o.color || '#bff6ff', o.k || 3.2);
    const mesh = new THREE.Mesh(g, m);
    mesh.position.copy(origin); mesh.position.y += o.y != null ? o.y : 1.0;
    mesh.rotation.order = 'YXZ'; mesh.rotation.y = yaw - Math.PI / 2; mesh.rotation.x = -Math.PI / 2 + (o.tilt || 0.25); mesh.rotation.z = o.roll || 0;
    if (o.flip) mesh.scale.x = -1;
    root.add(mesh);
    let t = 0; const dur = o.dur || 0.22;
    live.push({ update(dt) { t += dt; const k = t / dur; m.uniforms.uT.value = Math.min(1.2, k * 1.4); m.uniforms.uA.value = k < 0.6 ? 1 : Math.max(0, 1 - (k - 0.6) / 0.6); mesh.scale.setScalar(1 + k * 0.12); if (o.flip) mesh.scale.x *= -1; if (k > 1.25) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* คลื่นกระแทกบนพื้น */
  /* o.dark = สีเข้มด้านนอกของวง (ผสม premultiplied เห็นชัดบนพื้นหินสว่าง) ขอบในสว่าง · วงสีขาวล้วนให้วาบสั้นไม่ค้างเป็นแผ่นขาว */
  V.ring = function (pos, o) {
    o = o || {};
    const white = /^#f{6}$/i.test(o.color || '');
    const dark = o.dark || (white ? null : RING_DARK[(o.color || '').toLowerCase()]);
    let g, m;
    if (dark) {
      g = new THREE.RingGeometry(0.62, 1, 72);
      m = new THREE.ShaderMaterial(Object.assign({
        side: THREE.DoubleSide,
        uniforms: { uC: { value: new THREE.Color(o.color || '#38e8ff').multiplyScalar(Math.min(2.2, o.k || 2)) }, uD: { value: new THREE.Color(dark) }, uA: { value: 1 } },
        vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; varying vec2 vP;
          void main(){ float x = clamp((length(vP) - 0.62) / 0.38, 0.0, 1.0);
            float I = smoothstep(0.0, 0.16, x) * smoothstep(1.0, 0.5, x) * uA;
            vec3 c = mix(uC, uD, smoothstep(0.12, 0.62, x));
            gl_FragColor = vec4(c * I, I * 0.78); }`
      }, PREMUL));
    } else {
      g = new THREE.RingGeometry(0.85, 1, 64);
      m = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.color || '#38e8ff').multiplyScalar(white ? Math.min(1.3, o.k || 3) : (o.k || 3)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    }
    const mesh = new THREE.Mesh(g, m); mesh.rotation.x = -Math.PI / 2; mesh.position.copy(pos); mesh.position.y = (o.y || 0.06); mesh.renderOrder = 2;
    root.add(mesh);
    let t = 0; const dur = white ? Math.min(0.2, o.dur || 0.5) : (o.dur || 0.5), R = o.radius || 3;
    live.push({ update(dt) { t += dt; const k = t / dur; const e = 1 - Math.pow(1 - Math.min(1, k), 3); mesh.scale.setScalar(0.2 + e * R); const a = Math.max(0, 1 - k); if (m.uniforms) m.uniforms.uA.value = a; else m.opacity = a; if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };
  /* สีเข้มคู่ของสีสกิลที่ใช้บ่อย (ขอบนอกวงคลื่น) */
  const RING_DARK = { '#9fe8ff': '#1f7fd1', '#4fb8ff': '#1b4fa8', '#5ef2d6': '#0f8f86', '#a77bff': '#4b1fa8', '#6dff8e': '#1f9a4a', '#ff8a3a': '#9a2a08', '#ffd34f': '#a86400', '#ffc93a': '#a86400', '#d42cff': '#5a0f7a', '#38e8ff': '#0b5f9a', '#ff4fb8': '#8a1f6b', '#ff2e63': '#7a0f2a', '#4fc3ff': '#1b2f8f', '#ffab2e': '#9a4a00', '#5dff7a': '#1f8a3a' };

  /* ลำแสงตั้งจากพื้น (สกิล/อัลติ/ฟื้นพลัง) */
  V.pillar = function (pos, o) {
    o = o || {};
    const h = o.h || 6, rad = o.r || 0.7;
    const g = new THREE.CylinderGeometry(rad, rad * 1.25, h, 28, 1, true); g.translate(0, h / 2, 0);
    const col = new THREE.Color(o.color || '#ffd34f');
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: col.clone().multiplyScalar(1.8) }, uD: { value: new THREE.Color(o.dark || RING_DARK[(o.color || '').toLowerCase()] || col.clone().multiplyScalar(0.4)) }, uA: { value: 1 }, uTime: Mats.time, uSeed: { value: Math.random() * 40 } },
      // เสาแสงนุ่ม: กลางเสาสว่าง ขอบจางตามมุมมอง ริ้วแสงไหลขึ้นจาก noise (ไม่มีลายเส้นประ) · clamp ทุกฐานของ pow กันค่า NaN ที่ขอบบน
      vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; uniform float uTime; uniform float uSeed; varying vec2 vUv; varying float vF;` + NOISE + `
        void main(){ float y = clamp(vUv.y, 0.0, 1.0), an = vUv.x * 6.2832;
          float prof = smoothstep(0.0, 0.12, y) * pow(1.0 - y, 1.25);
          float face = pow(clamp(vF, 0.0, 1.0), 1.4);
          float str = n3(vec3(cos(an) * 1.7 + uSeed, sin(an) * 1.7, y * 2.8 - uTime * 2.6));
          float I = prof * face * (0.4 + 0.8 * smoothstep(0.3, 0.85, str)) * uA;
          vec3 c = mix(uD, uC, smoothstep(0.1, 0.5, I)) + smoothstep(0.5, 0.95, I) * 0.7;
          gl_FragColor = vec4(c * I, I * 0.6); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.position.copy(pos); mesh.position.y = 0; root.add(mesh);
    let t = 0; const dur = o.dur || 0.8;
    live.push({ update(dt) { t += dt; const k = t / dur; mesh.scale.set(1 + k * 0.4, Math.min(1, k * 5), 1 + k * 0.4); m.uniforms.uA.value = Math.max(0, 1 - k); mesh.rotation.y += dt * 2; if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* ลำแสงหนา (เลเซอร์บอส): ท่อแสงจากจุดยิงถึงปลาย แกนสว่างขาว ขอบจางตามมุมมอง ริ้วแสงไหลตามลำ พองออกเร็วแล้วหดหาย (ไม่มีเส้นขอบ)
     o: {color, dark, r รัศมีลำ, dur} */
  V.beam = function (from, to, o) {
    o = o || {};
    const L = from.distanceTo(to), rad = o.r || 0.45;
    if (L < 0.05) return;
    const g = new THREE.CylinderGeometry(rad, rad, L, 24, 1, true); g.translate(0, L / 2, 0); g.rotateX(Math.PI / 2);
    const col = new THREE.Color(o.color || '#38e8ff');
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: col.clone().multiplyScalar(1.8) }, uD: { value: new THREE.Color(o.dark || col.clone().multiplyScalar(0.4)) }, uA: { value: 1 }, uL: { value: L }, uTime: Mats.time, uSeed: { value: Math.random() * 40 } },
      vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; uniform float uL; uniform float uTime; uniform float uSeed; varying vec2 vUv; varying float vF;` + NOISE + `
        void main(){ float y = clamp(vUv.y, 0.0, 1.0), an = vUv.x * 6.2832;
          float prof = smoothstep(0.0, 0.03, y) * (1.0 - smoothstep(0.82, 1.0, y));
          float face = clamp(vF, 0.0, 1.0);
          float str = n3(vec3(cos(an) * 1.4 + uSeed, sin(an) * 1.4, y * uL * 0.35 - uTime * 9.0));
          float I = prof * (0.3 + 0.7 * pow(face, 1.2)) * (0.55 + 0.6 * smoothstep(0.3, 0.85, str)) * uA;
          vec3 c = mix(uD, uC, smoothstep(0.1, 0.5, I)) + pow(face, 5.0) * 0.9 * uA;
          gl_FragColor = vec4(c * I, I * 0.72); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.position.copy(from); mesh.lookAt(to); mesh.renderOrder = 7; mesh.frustumCulled = false; root.add(mesh);
    let t = 0; const dur = o.dur || 0.5;
    live.push({ update(dt) { t += dt; const k = t / dur;
      const w = k < 0.15 ? 0.35 + k / 0.15 * 0.9 : 1.25 * Math.max(0, 1 - (k - 0.15) / 0.85) + 0.05;
      mesh.scale.set(w, w, 1); m.uniforms.uA.value = Math.max(0, 1 - Math.max(0, k - 0.3) / 0.7);
      if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* โดมกันโจมตี (block / if_shield) ติดตัวฮีโร่ */
  V.bubble = function (parent, o) {
    o = o || {};
    const g = new THREE.IcosahedronGeometry(o.r || 1.05, 2);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uC: { value: new THREE.Color(o.color || '#38e8ff').multiplyScalar(1.8) }, uA: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f = pow(max(1.0 - abs(dot(vN, vV)), 0.0), 2.2); float hex = step(0.92, fract(vP.y * 9.0 + uTime)) * 0.4; float a = (f + hex * f) * uA; gl_FragColor = vec4(uC * a, a); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.position.y = o.y || 0.9; parent.add(mesh);
    return { mesh, set(v) { m.uniforms.uA.value = v; mesh.visible = v > 0.01; }, dispose() { parent.remove(mesh); g.dispose(); m.dispose(); } };
  };

  /* ---------- ไฟจริงจาก noise (ใช้ร่วมหลายสกิล) ----------
     ผสมแบบ premultiplied: สีเข้มบังพื้นได้ (เห็นชัดบนพื้นหินสว่าง) + แกนสว่างบวกแสงให้ bloom */
  const NOISE = `
    float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h3(i), h3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(h3(i + vec3(0.0, 1.0, 0.0)), h3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
                 mix(mix(h3(i + vec3(0.0, 0.0, 1.0)), h3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(h3(i + vec3(0.0, 1.0, 1.0)), h3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }
    float fbm3(vec3 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * n3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return v; }
    float fbm2o(vec3 p){ return n3(p) * 0.66 + n3(p * 2.1 + vec3(4.1, 1.3, 7.7)) * 0.34; }
    vec3 fireRamp(float I){
      vec3 c = mix(vec3(0.5, 0.04, 0.02), vec3(0.98, 0.22, 0.03), smoothstep(0.03, 0.36, I));
      c = mix(c, vec3(1.0, 0.5, 0.06), smoothstep(0.36, 0.7, I));
      c = mix(c, vec3(1.0, 0.84, 0.42), smoothstep(0.8, 0.99, I));
      return c * (1.0 + smoothstep(0.6, 1.0, I) * 0.75); }`;
  const PREMUL = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  V.NOISE = NOISE; V.PREMUL = PREMUL;

  /* กำแพงไฟวงกลม (ไฟร์วอลล์): เปลวไฟ 2 ชั้นไหวขึ้นและวนรอบตัว + พื้นวงไฟร้อน + ตารางหกเหลี่ยมไฟร์วอลล์สแกนเป็นคลื่น
     คืน {grp, set(grow, alpha), dispose()} · grow 0..1.3 = ความสูงเปลว (ลุกพรึ่บ/มอดลง) */
  const _fwP = new THREE.Vector3();
  V.fireWall = function (R) {
    const grp = new THREE.Group();
    const H = 1.7;
    const wallMat = (seed, spin, front) => new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uTime: Mats.time, uGrow: { value: 0 }, uA: { value: 1 }, uSeed: { value: seed }, uSpin: { value: spin }, uFront: { value: front }, uCam: { value: new THREE.Vector2(0, 1) } },
      vertexShader: `varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: NOISE + `
        uniform float uTime, uGrow, uA, uSeed, uSpin, uFront; uniform vec2 uCam; varying vec2 vUv; varying vec3 vP;
        void main(){
          float y = vUv.y;
          float near = smoothstep(0.2, 0.85, dot(normalize(vP.xz + vec2(1e-4)), uCam));   // ฝั่งที่ใกล้กล้อง: เปลวเตี้ยและบางลง ไม่บังศัตรู
          float ang = atan(vP.z, vP.x) + uTime * uSpin;
          vec2 cs = vec2(cos(ang), sin(ang));
          vec3 q = vec3(cs * 3.4, y * 1.5 - uTime * 1.9) + uSeed;
          float f = fbm3(q) * 0.8 + fbm2o(vec3(cs * 7.0, y * 3.2 - uTime * 3.1) + uSeed) * 0.4;
          float tall = 0.55 + 0.75 * n3(vec3(cs * 2.6, uTime * 0.9 + uSeed));   // ลิ้นไฟสูงต่ำไม่เท่ากัน
          float hgt = y / max(uGrow * tall * mix(1.0, 0.42, near), 0.001);
          float x = max(0.0, f * 1.7 - hgt * 1.3 - 0.16);
          float lick = n3(vec3(cs * 19.0, y * 3.5 - uTime * 4.2 + uSeed));   // ริ้วเปลวแนวตั้งละเอียด ไม่ให้โคนไฟเป็นแผ่นเรียบ
          float I = (1.0 - exp(-x * 1.9)) * (0.55 + 0.6 * lick) * smoothstep(0.0, 0.1, y);
          if (I < 0.02) discard;
          float a = smoothstep(0.02, 0.38, I) * uA * (gl_FrontFacing ? uFront : 1.0) * mix(1.0, 0.6, near);
          vec3 c = fireRamp(I);
          gl_FragColor = vec4(c * a, a * 0.92);
        }`
    }, PREMUL));
    const gWall = new THREE.CylinderGeometry(R * 1.1, R, H, 96, 1, true); gWall.translate(0, H / 2, 0);
    const gInner = new THREE.CylinderGeometry(R * 0.98, R * 0.9, H * 0.8, 96, 1, true); gInner.translate(0, H * 0.4, 0);
    const outer = new THREE.Mesh(gWall, wallMat(0, 0.55, 0.3)), inner = new THREE.Mesh(gInner, wallMat(13.7, -0.8, 0.22));
    outer.renderOrder = 6; inner.renderOrder = 5;
    // พื้น: แถบไฟร้อนใต้กำแพง + รัศมีไหม้ + ตารางหกเหลี่ยมสว่างเป็นคลื่นวิ่งออก (ไม่มีเส้นขอบหนา ใช้ไล่สีในช่อง)
    const S = R + 1.3, gFloor = new THREE.PlaneGeometry(S * 2, S * 2); gFloor.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShaderMaterial(Object.assign({
      uniforms: { uTime: Mats.time, uA: { value: 0 }, uR: { value: R }, uK: { value: 0 } },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: NOISE + `
        uniform float uTime, uA, uR, uK; varying vec2 vP;
        float hexD(vec2 p){ p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
        void main(){
          float r = length(vP), Rk = uR * uK;
          float n = n3(vec3(vP * 1.3, uTime * 0.8));
          float db = (r - Rk) / (0.28 + n * 0.12), dh = (r - Rk) / 0.7;
          float band = exp(-db * db);
          float halo = exp(-dh * dh) * 0.5;
          vec2 s = vec2(1.0, 1.7320508), hp = vP * 1.7;
          vec2 a = mod(hp, s) - s * 0.5, b = mod(hp - s * 0.5, s) - s * 0.5, gv = dot(a, a) < dot(b, b) ? a : b;
          vec2 id = hp - gv; float e = 0.5 - hexD(gv);
          float cid = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
          float wave = pow(max(0.5 + 0.5 * sin(r * 2.6 - uTime * 6.0), 0.0), 5.0);
          float inside = smoothstep(Rk + 0.05, Rk - 0.6, r) * smoothstep(0.35, 1.3, r);
          float fill = smoothstep(0.0, 0.5, e) * (0.25 + 0.75 * wave) * (0.55 + 0.45 * sin(uTime * 4.0 + cid * 6.283));
          float seam = smoothstep(0.07, 0.0, e) * (0.35 + 0.65 * wave);
          float hex = inside * (fill * 0.22 + seam * 0.7);
          vec3 hot = vec3(1.0, 0.45, 0.08) * band * 1.6 + vec3(1.0, 0.36, 0.04) * hex * 1.5 + vec3(1.0, 0.8, 0.4) * band * band * 0.9;
          float cov = clamp(band * 0.6 + halo * 0.22, 0.0, 1.0) * uA, hc = clamp(hex, 0.0, 1.0) * 0.45 * uA;
          vec3 col = mix(vec3(0.28, 0.04, 0.02), vec3(0.85, 0.22, 0.04), band) * cov + vec3(1.0, 0.42, 0.06) * hc + hot * uA * 0.5;
          cov = clamp(cov + hc, 0.0, 1.0);
          gl_FragColor = vec4(col, cov);
        }`
    }, PREMUL));
    const floor = new THREE.Mesh(gFloor, floorMat); floor.position.y = 0.025; floor.renderOrder = 3;
    grp.add(floor, inner, outer);
    return {
      grp,
      set(grow, alpha, spread) {
        if (camera) { grp.getWorldPosition(_fwP); const c = outer.material.uniforms.uCam.value.set(camera.position.x - _fwP.x, camera.position.z - _fwP.z); if (c.lengthSq() > 1e-6) c.normalize(); inner.material.uniforms.uCam.value.copy(c); }
        outer.material.uniforms.uGrow.value = grow; inner.material.uniforms.uGrow.value = grow * 0.9;
        outer.material.uniforms.uA.value = inner.material.uniforms.uA.value = alpha;
        floorMat.uniforms.uA.value = alpha; floorMat.uniforms.uK.value = spread;
        const sp = Math.max(0.05, spread); outer.scale.set(sp, 1, sp); inner.scale.set(sp, 1, sp);
      },
      dispose() { grp.parent && grp.parent.remove(grp); [gWall, gInner, gFloor].forEach(g => g.dispose()); [outer.material, inner.material, floorMat].forEach(m => m.dispose()); }
    };
  };

  /* โดมรังผึ้งพลังงาน (If Shield): ช่องหกเหลี่ยมประกอบตัวจากล่างขึ้นบน ขอบช่องเป็นแสงบาง ๆ (ไม่ใช่เส้นทึบ)
     แถบสแกนวิ่งขึ้น ช่องสุ่มประกาย สว่างวาบทั้งโดมเมื่อสะท้อน · คืน {mesh, set(k ประกอบ 0..1, alpha), hit(), dispose()} */
  V.hexDome = function (parent, o) {
    o = o || {};
    const R = o.r || 1.2, g = new THREE.SphereGeometry(R, 48, 28);
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(o.color || '#ffc93a') }, uA: { value: 1 }, uK: { value: 0 }, uFlash: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec2 vUv;
        void main(){ vUv = uv; vP = position / ${R.toFixed(3)}; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uA, uK, uFlash, uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec2 vUv;
        float hexD(vec2 p){ p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
        void main(){
          float fres = pow(max(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0), 2.2);
          vec2 hp = vec2(vUv.x * 24.0, vUv.y * 13.0);
          vec2 s = vec2(1.0, 1.7320508), a = mod(hp, s) - s * 0.5, b = mod(hp - s * 0.5, s) - s * 0.5, gv = dot(a, a) < dot(b, b) ? a : b;
          vec2 id = hp - gv; float e = 0.5 - hexD(gv);
          float cid = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
          float h = vP.y * 0.5 + 0.5;
          float appear = smoothstep(0.0, 0.1, uK * 1.5 - h - cid * 0.35);
          float seam = smoothstep(0.075, 0.0, e), fill = smoothstep(0.02, 0.4, e);
          float scan = pow(max(0.5 + 0.5 * sin(vP.y * 7.0 - uTime * 4.5), 0.0), 10.0);
          float tw = smoothstep(0.9, 1.0, fract(cid * 7.13 + uTime * 0.7));
          float al = ((fres * 0.75 + 0.1) * (fill * 0.32 + seam) + scan * (seam * 0.7 + fill * 0.12) + tw * fill * 0.3) * appear;
          al += uFlash * (seam * 0.7 + fill * 0.12 + fres * 0.25);
          al = clamp(al, 0.0, 1.0) * uA * smoothstep(-0.12, 0.05, vP.y * ${R.toFixed(3)} + 0.85);
          vec3 c = uC * (0.9 + seam * 1.1 + uFlash * seam * 1.2 + scan * 0.5);
          gl_FragColor = vec4(c * al, al * 0.55);
        }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 6; parent.add(mesh);
    let flash = 0;
    return {
      mesh,
      set(k, a) { m.uniforms.uK.value = k; m.uniforms.uA.value = a; },
      hit() { flash = 1; },
      tick(dt) { flash = Math.max(0, flash - dt * 3.5); m.uniforms.uFlash.value = flash; },
      dispose() { parent.remove(mesh); g.dispose(); m.dispose(); }
    };
  };

  /* ฟื้นพลัง: วงแสงเขียวนุ่มบนพื้น + เกลียวละอองแสงลอยขึ้นรอบตัว + เสาแสงนุ่ม (ไม่เป็นกล่อง) */
  V.heal = function (pos, o) {
    o = o || {};
    const col = o.color || '#6dff8e';
    V.pillar(pos, { color: col, h: 3.2, r: 0.75, dur: 0.9 });
    V.ring(pos, { color: col, radius: 1.9, dur: 0.55, k: 1.8 });
    const p = new THREE.Vector3();
    for (let k = 0; k < 26; k++) {
      const a = k / 26 * 6.283 * 2, r = 0.55 + (k % 3) * 0.12;
      p.set(pos.x + Math.cos(a) * r, 0.1 + k * 0.03, pos.z + Math.sin(a) * r);
      V.spark(p, { x: -Math.sin(a) * 1.1, y: 1.6 + Math.random() * 1.4, z: Math.cos(a) * 1.1 }, k % 4 ? col : '#eaffd6', 0.16 + Math.random() * 0.1, 0.9 + Math.random() * 0.5, -0.4, 0.9);
    }
  };

  /* หางแสงตามวัตถุ (ลูกธนู ขวานขว้าง ลูกเวท): ริบบอนหันหากล้องเสมอ หัวสว่างแกนขาว หางจางนุ่ม ไม่มีขอบแข็ง
     o: {color, width, n จุด, fade วินาทีหลังหยุด} · คืน {push(pos), stop(), alive} ต้องเรียก push ทุกเฟรม (อัปเดตใน live เอง) */
  V.ribbon = function (o) {
    o = o || {};
    const N = o.n || 16, Wd = o.width || 0.22;
    const g = new THREE.BufferGeometry(), pos = new Float32Array(N * 2 * 3), uv = new Float32Array(N * 2 * 2), idx = [];
    for (let i = 0; i < N; i++) { uv.set([i / (N - 1), 0, i / (N - 1), 1], i * 4); if (i < N - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(o.color || '#38e8ff') }, uD: { value: o.dark ? new THREE.Color(o.dark) : new THREE.Color(o.color || '#38e8ff').multiplyScalar(0.42) }, uA: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; varying vec2 vUv;
        void main(){ float along = pow(clamp(1.0 - vUv.x, 0.0, 1.0), 1.4); float across = 1.0 - pow(min(abs(vUv.y * 2.0 - 1.0), 1.0), 1.6);
          float core = pow(max(across, 0.0), 6.0) * smoothstep(0.4, 1.0, 1.0 - vUv.x);
          float a = along * across * uA;
          vec3 c = mix(mix(uD, uC * 1.6, smoothstep(0.05, 0.6, across)), vec3(1.6), core);
          gl_FragColor = vec4(c * a, a * 0.78); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 7; root.add(mesh);
    const hist = []; let stopT = -1; const side = new THREE.Vector3(), seg = new THREE.Vector3(), view = new THREE.Vector3(), flat = new THREE.Vector3();
    const api = { alive: true, push(p) { if (hist.length && hist[0].distanceToSquared(p) < 1e-4) { hist[0].copy(p); return; } hist.unshift(p.clone()); if (hist.length > N) hist.pop(); }, stop() { if (stopT < 0) stopT = 0; } }; // ตำแหน่งซ้ำ (วัตถุหยุด/เฟรมเวลาหยุด) ไม่เพิ่มจุด กันริบบอนพับเป็นเส้น
    live.push({
      update(dt) {
        if (stopT >= 0) { stopT += dt; hist.push(hist[hist.length - 1]); hist.shift(); m.uniforms.uA.value = Math.max(0, 1 - stopT / (o.fade || 0.22)); if (stopT > (o.fade || 0.22)) { root.remove(mesh); g.dispose(); m.dispose(); api.alive = false; return false; } }
        if (hist.length < 2) return true;
        for (let i = 0; i < N; i++) {
          const p = hist[Math.min(i, hist.length - 1)], q = hist[Math.min(i + 1, hist.length - 1)], pr = hist[Math.max(0, Math.min(i, hist.length - 1) - 1)];
          seg.subVectors(pr, q); if (seg.lengthSq() < 1e-6) seg.set(0, 0, 1);
          if (camera) view.subVectors(camera.position, p); else view.set(0, 1, 0);
          /* หันหากล้อง แต่ถ้าแนวบินเกือบขนานกับสายตา (ยิงพุ่งออกจากกล้อง) ให้ค่อย ๆ วางแบนกับพื้น จะยังเห็นเป็นแถบจากด้านหลัง */
          seg.normalize(); view.normalize();
          side.crossVectors(seg, view); const sl = side.length();
          flat.crossVectors(seg, UPV); const fl = flat.length();
          if (sl > 1e-4) side.divideScalar(sl);
          if (fl > 1e-4) { flat.divideScalar(fl); if (side.dot(flat) < 0) flat.negate(); const w = Math.min(1, Math.max(0, (0.6 - sl) / 0.45)); side.lerp(flat, w).normalize(); }
          side.multiplyScalar(Wd * (1 - i / N * 0.5));
          pos.set([p.x + side.x, p.y + side.y, p.z + side.z, p.x - side.x, p.y - side.y, p.z - side.z], i * 6);
        }
        g.attributes.position.needsUpdate = true;
        return true;
      }
    });
    return api;
  };
  /* เส้นแสงพุ่ง (ท่าพุ่ง/วาร์ป): แถบแสงจากจุดเริ่มถึงจุดหยุด จางหายเร็ว */
  /* o: {color, dark, width, dur, rev หัวสว่างอยู่ที่จุดเริ่ม, jit สั่นข้างแบบสายฟ้า (เมตร)} */
  V.streak = function (from, to, o) {
    o = o || {};
    const n = o.jit ? 14 : 10;
    const r = V.ribbon({ color: o.color, dark: o.dark, width: o.width || 0.32, n: n + 1, fade: o.dur || 0.3 });
    const a = o.rev ? to : from, b = o.rev ? from : to, d = new THREE.Vector3().subVectors(b, a), sd = new THREE.Vector3(-d.z, 0, d.x).normalize();
    for (let i = 0; i <= n; i++) {
      const p = new THREE.Vector3().lerpVectors(a, b, i / n);
      if (o.jit && i > 0 && i < n) { p.addScaledVector(sd, (Math.random() - 0.5) * 2 * o.jit); p.y += (Math.random() - 0.5) * o.jit; }
      r.push(p);
    }
    r.stop();
  };

  /* ---------- วงเตือนบนพื้น (เห็นก่อนโดน หลบได้) ----------
     พื้นวงนุ่มสีเข้ม + แสงเติมจากกลางออกขอบตามเวลานับถอยหลัง ขอบเป็นประกายแสงวิ่ง (ไม่ใช่เส้นทึบ) ครบเวลาแล้ววาบหาย
     o: {r, dur, color, dark, hold (วินาทีค้างหลังครบ)} · คืน {pos, end()} */
  V.tele = function (pos, o) {
    o = o || {};
    const R = o.r || 3, col = new THREE.Color(o.color || '#ff8a3a');
    const g = new THREE.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2);
    const m = new THREE.ShaderMaterial(Object.assign({
      uniforms: { uC: { value: col.clone().multiplyScalar(1.7) }, uD: { value: new THREE.Color(o.dark || RING_DARK[(o.color || '').toLowerCase()] || col.clone().multiplyScalar(0.38)) }, uK: { value: 0 }, uA: { value: 0 }, uF: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uK; uniform float uA; uniform float uF; uniform float uTime; varying vec2 vP;
        void main(){ float r = length(vP); if (r > 1.0) discard; float an = atan(vP.y, vP.x);
          float body = smoothstep(1.0, 0.9, r) * (0.14 + 0.14 * r);
          float fill = smoothstep(uK, uK - 0.05, r) * (0.08 + 0.16 * r);
          float de = (r - 0.955) / 0.03, edge = exp(-de * de);
          float sp = pow(max(0.5 + 0.5 * sin(an * 12.0 - uTime * 9.0), 0.0), 5.0) + pow(max(0.5 + 0.5 * sin(an * 7.0 + uTime * 6.0), 0.0), 8.0) * 0.6;
          float df = (r - uK) / 0.04, front = exp(-df * df) * step(0.03, uK) * (1.0 - step(0.999, uK));
          float I = (body + fill + edge * (0.12 + 0.95 * sp) + front * 0.7 + uF * smoothstep(1.0, 0.2, r) * 0.6) * uA;
          vec3 c = mix(uD, uC, clamp(edge * sp + front + fill * 1.2 + uF, 0.0, 1.0));
          gl_FragColor = vec4(c * I, min(1.0, I) * 0.8); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.position.set(pos.x, 0.03, pos.z); mesh.scale.set(R, 1, R); mesh.renderOrder = 2; root.add(mesh);
    let t = 0, out = -1; const dur = o.dur || 0.6, hold = o.hold || 0;
    const api = { pos: mesh.position, end() { if (out < 0) out = 0; } };
    live.push({ update(dt) {
      t += dt; const u = m.uniforms;
      if (out < 0) { u.uA.value = Math.min(1, t / 0.1); u.uK.value = Math.min(1, t / dur); if (t >= dur + hold) out = 0; return true; }
      out += dt; u.uK.value = 1; u.uF.value = Math.max(0, 1 - out / 0.12); u.uA.value = Math.max(0, 1 - out / 0.22);
      if (out > 0.22) { root.remove(mesh); g.dispose(); m.dispose(); return false; }
      return true;
    } });
    return api;
  };
  /* แนวเตือนยาวบนพื้น (ธนูทะลวง): แถบนุ่มเติมแสงจากต้นถึงปลาย ประกายวิ่งตามขอบ · คืน {set(from, dir), fire(), end()} */
  V.lane = function (from, dir, o) {
    o = o || {};
    const L = o.len || 18, W = o.w || 1.4, col = new THREE.Color(o.color || '#ffc93a');
    const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.translate(0, 0, 0.5);
    const m = new THREE.ShaderMaterial(Object.assign({
      uniforms: { uC: { value: col.clone().multiplyScalar(1.8) }, uD: { value: new THREE.Color(o.dark || RING_DARK[(o.color || '').toLowerCase()] || col.clone().multiplyScalar(0.38)) }, uK: { value: 0 }, uA: { value: 0 }, uF: { value: 0 }, uTime: Mats.time, uL: { value: L } },
      vertexShader: `varying vec2 vP; void main(){ vP = vec2(position.x * 2.0, position.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uK; uniform float uA; uniform float uF; uniform float uTime; uniform float uL; varying vec2 vP;
        void main(){ float ax = abs(vP.x), x = vP.y;
          float ends = smoothstep(0.0, 0.03, x) * smoothstep(1.0, 0.86, x);
          float body = smoothstep(1.0, 0.6, ax) * ends;
          float fill = smoothstep(uK, uK - 0.04, x);
          float core = exp(-ax * ax / 0.05);
          float de = (ax - 0.88) / 0.08, edge = exp(-de * de);
          float sp = pow(max(0.5 + 0.5 * sin(x * uL * 1.4 - uTime * 16.0), 0.0), 6.0);
          float I = (body * (0.2 + 0.25 * fill) + core * fill * ends * (0.35 + uF * 1.4) + edge * sp * ends * 0.9) * uA;
          vec3 c = mix(uD, uC, clamp(core * fill + edge * sp + uF, 0.0, 1.0));
          gl_FragColor = vec4(c * I, min(1.0, I) * 0.8); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.scale.set(W, 1, L); mesh.renderOrder = 2; root.add(mesh);
    const set = (p, d) => { mesh.position.set(p.x, 0.035, p.z); mesh.rotation.y = Math.atan2(d.x, d.z); };
    set(from, dir);
    let t = 0, out = -1; const dur = o.dur || 0.5;
    live.push({ update(dt) {
      t += dt; const u = m.uniforms;
      if (out < 0) { u.uA.value = Math.min(1, t / 0.08); u.uK.value = Math.min(1, t / dur); return true; }
      out += dt; u.uK.value = 1; u.uF.value = Math.max(0, 1 - out / 0.25); u.uA.value = Math.max(0, 1 - out / 0.45);
      if (out > 0.45) { root.remove(mesh); g.dispose(); m.dispose(); return false; }
      return true;
    } });
    return { set, fire() { if (out < 0) out = 0; }, end() { if (out < 0) out = 0.2; } };
  };
  /* จานหมุนเกลียว (หลุมดำ/พายุหมุน): แขนเกลียวจาก noise ไล่สีเข้ม › สว่าง ขอบในเรือง ไม่มีเส้นขอบ
     o: {r, inner (0..1 สัดส่วนรูใน), color, dark, hot, spin, twist, alpha} · คืน {mesh, set(alpha), dispose()} (mesh วางเองได้) */
  V.swirl = function (o) {
    o = o || {};
    const col = new THREE.Color(o.color || '#9b5cff');
    const g = new THREE.PlaneGeometry(2, 2);
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: col.clone().multiplyScalar(1.5) }, uD: { value: new THREE.Color(o.dark || '#1c0838') }, uH: { value: new THREE.Color(o.hot || '#ffd6ff').multiplyScalar(1.6) }, uA: { value: 0 }, uIn: { value: o.inner == null ? 0.35 : o.inner }, uSpin: { value: o.spin || 3 }, uTw: { value: o.twist || 2.2 }, uTime: Mats.time, uSeed: { value: Math.random() * 30 } },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform vec3 uH; uniform float uA; uniform float uIn; uniform float uSpin; uniform float uTw; uniform float uTime; uniform float uSeed; varying vec2 vP;` + NOISE + `
        void main(){ float r = length(vP); if (r > 1.0) discard; float an = atan(vP.y, vP.x);
          float sp = an + log(r + 0.04) * uTw - uTime * uSpin;
          float n = fbm2o(vec3(cos(sp) * 1.8 + uSeed, sin(sp) * 1.8, r * 2.5 - uTime * 0.4));
          float band = smoothstep(uIn * 0.8, uIn * 1.15, r) * smoothstep(1.0, 0.5, r);
          float arms = smoothstep(0.38, 0.78, n);
          float dl = (r - uIn * 1.08) / 0.07, lip = exp(-dl * dl);
          float I = (band * (0.28 + 0.85 * arms) + lip * 0.9) * uA;
          vec3 c = mix(uD, uC, smoothstep(0.15, 0.75, arms * band)) + uH * lip;
          gl_FragColor = vec4(c * I, min(1.0, I) * 0.85); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.scale.setScalar(o.r || 2); mesh.renderOrder = 3;
    return { mesh, set(a) { m.uniforms.uA.value = (o.alpha || 1) * a; }, dispose() { mesh.parent && mesh.parent.remove(mesh); g.dispose(); m.dispose(); } };
  };

  /* ---------- กระสุน: เป็นวัตถุจริง (ลูกธนู คริสตัล ลูกบาศก์ข้อมูล หัวกระสุน อุกกาบาต) มีแสงประกอบเล็กน้อย ---------- */
  /* opts: {from, to(Vector3|fn), speed, color, size, homing, onHit(pos), arc, kind:'orb'|'arrow'|'packet'|'bullet'|'meteor', maxT, ground} */
  V.shoot = function (o) {
    const grp = new THREE.Group(); grp.position.copy(o.from);
    const col = o.color || '#38e8ff';
    const pj = Phys.proj(o.kind || 'orb', col, o.size || 0.16);
    grp.add(pj.obj);
    root.add(grp);
    const vel = new THREE.Vector3(); const tgt = new THREE.Vector3();
    const prevP = new THREE.Vector3().copy(o.from), segL = new THREE.Line3(), segC = new THREE.Vector3();
    const getT = () => typeof o.to === 'function' ? o.to() : o.to;
    const getHit = o.hitTo || getT; // จุดตรวจโดน (ตัวเป้าจริง) แยกจากจุดเล็งได้ ลูกที่เล็งพลาดจะบินเลยไป
    tgt.copy(getT()); vel.subVectors(tgt, o.from).normalize().multiplyScalar(o.speed || 16);
    if (o.arc) vel.y += o.arc;
    let t = 0;
    const rb = o.trail ? V.ribbon({ color: o.trail === true ? col : o.trail, width: o.trailW || 0.16, n: o.trailN || 14 }) : null;
    if (rb) rb.push(grp.position);
    live.push({
      update(dt) {
        t += dt;
        if (o.homing) { tgt.copy(getT()); const want = tgt.clone().sub(grp.position).normalize().multiplyScalar(o.speed || 14); vel.lerp(want, Math.min(1, dt * (o.homing || 4))); }
        if (o.grav) vel.y -= o.grav * dt;
        prevP.copy(grp.position);
        grp.position.addScaledVector(vel, dt);
        if (pj.align) grp.lookAt(grp.position.clone().add(vel)); // หัวชี้ตามทางบิน
        if (rb) rb.push(grp.position);
        pj.tick && pj.tick(grp, vel, dt);
        if (Math.random() < pj.spark) V.spark(grp.position, { x: (Math.random() - 0.5) * 0.6, y: (Math.random() - 0.5) * 0.6, z: (Math.random() - 0.5) * 0.6 }, pj.sparkCol || col, pj.sparkSize || 0.2, 0.28, 0, 2);
        // ระยะจากเป้าถึงช่วงทางที่บินผ่านเฟรมนี้ (ลูกเร็วหรือเฟรมตกก็ไม่ทะลุผ่านเป้า)
        const hp = getHit(); segL.set(prevP, grp.position); segL.closestPointToPoint(hp, true, segC);
        const d = segC.distanceTo(hp);
        const hit = d < (o.hitR || 0.6) || (o.ground && grp.position.y <= 0.1);
        if (hit || t > (o.maxT || 2.2)) {
          const p = grp.position.clone();
          if (hit && o.onHit) o.onHit(p.clone());
          if (hit && pj.hit) pj.hit(p, vel, !!o.ground);
          if (hit && o.ground && pj.keep) { grp.position.y = 0.22 * pj.obj.scale.x; Phys.stick(grp, { life: o.stay || 2.2 }); }
          else root.remove(grp);
          if (rb) rb.stop();
          return false;
        }
        return true;
      }
    });
  };

  /* ---------- ออร่าและแสงตามอาวุธ ---------- */
  V.aura = function (hero, id) {
    const a = Catalog.auras.find(x => x.id === id); if (!a || !a.color) return null;
    let acc = 0; const p = new THREE.Vector3();
    const obj = {
      update(dt) {
        acc += dt * 26;
        while (acc > 1) {
          acc--;
          hero.root.getWorldPosition(p);
          const ang = Math.random() * 6.283, r = 0.35 + Math.random() * 0.35;
          p.x += Math.cos(ang) * r; p.z += Math.sin(ang) * r; p.y += Math.random() * 0.4;
          const up = id === 'flame' ? 2.6 : id === 'void' ? 0.6 : 1.4;
          V.spark(p, { x: (Math.random() - 0.5) * 0.3, y: up * (0.5 + Math.random() * 0.6), z: (Math.random() - 0.5) * 0.3 }, a.color, id === 'star' ? 0.12 : 0.17, 0.9 + Math.random() * 0.5, id === 'frost' ? 0.6 : -0.3, 0.6);
        }
        return true;
      }
    };
    return obj;
  };

  /* ริบบอนแสงตามปลายอาวุธ (เปิดระหว่างฟัน) */
  V.trail = function (hero, hex) {
    const N = 18;
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 2 * 3), uv = new Float32Array(N * 2 * 2), idx = [];
    for (let i = 0; i < N; i++) { uv[i * 4] = i / (N - 1); uv[i * 4 + 1] = 0; uv[i * 4 + 2] = i / (N - 1); uv[i * 4 + 3] = 1; if (i < N - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(hex || '#38e8ff').multiplyScalar(2.6) }, uA: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; varying vec2 vUv; void main(){ float a = pow(clamp(1.0 - vUv.x, 0.0, 1.0), 1.4) * smoothstep(0.0, 0.5, vUv.y) * uA; gl_FragColor = vec4(uC * a, a); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; root.add(mesh);
    const hist = []; const a = new THREE.Vector3(), b = new THREE.Vector3();
    let on = 0;
    return {
      set(v) { on = v; },
      update() {
        if (!hero.tip || !hero.tip.parent) return true;
        hero.tip.parent.getWorldPosition(a); hero.tip.getWorldPosition(b);
        a.lerp(b, 0.25);
        hist.unshift([a.clone(), b.clone()]); if (hist.length > N) hist.pop();
        for (let i = 0; i < N; i++) { const h = hist[Math.min(i, hist.length - 1)]; pos.set([h[0].x, h[0].y, h[0].z, h[1].x, h[1].y, h[1].z], i * 6); }
        g.attributes.position.needsUpdate = true;
        m.uniforms.uA.value += ((on ? 1 : 0) - m.uniforms.uA.value) * 0.35;
        return true;
      },
      dispose() { root.remove(mesh); g.dispose(); m.dispose(); }
    };
  };

  /* ---------- ตัวเลขดาเมจ (DOM) ---------- */
  const layer = () => document.getElementById('fx-layer');
  const pv = new THREE.Vector3();
  V.num = function (pos, text, cls) {
    if (!camera) return;
    const el = document.createElement('div'); el.className = 'dmg ' + (cls || ''); el.textContent = text;
    layer().appendChild(el);
    const base = pos.clone(); const dx = (Math.random() - 0.5) * 50; let t = 0;
    live.push({
      update(dt) {
        t += dt;
        pv.copy(base); pv.y += t * 0.9; pv.project(camera);
        const x = (pv.x * 0.5 + 0.5) * innerWidth + dx * t, y = (-pv.y * 0.5 + 0.5) * innerHeight;
        const s = t < 0.12 ? 0.6 + t / 0.12 * 0.8 : Math.max(1, 1.4 - (t - 0.12) * 2);
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`;
        el.style.opacity = String(Math.max(0, 1 - Math.max(0, t - 0.6) / 0.4));
        if (t > 1.0 || pv.z > 1) { el.remove(); return false; }
        return true;
      }
    });
  };

  /* ป้ายตัดฉาก (คัตอิน) และป้ายกลางจอ */
  /* ป้ายท่าไม้ตาย: แถบเฉียงสีประจำท่า (--uc) ไอคอนท่า + ชื่อ + คำอธิบาย แสงกวาดผ่านหนึ่งครั้ง และแสงเรืองขอบจอสั้น ๆ (ไม่มีลายเส้น) */
  V.cutin = function (title, sub, color, icon) {
    const el = document.createElement('div'); el.className = 'cutin';
    if (color) el.style.setProperty('--uc', color);
    const ic = icon && typeof SKILL_ICONS !== 'undefined' && SKILL_ICONS.has(icon) ? `<img class="cic" src="assets/skill-icons/${icon}.webp" alt="">` : '';
    el.innerHTML = `<div class="sw"></div>${ic}<div class="tx">${esc(title)}<small>${esc(sub || '')}</small></div>`;
    const edge = document.createElement('div'); edge.className = 'cutin-edge'; if (color) edge.style.setProperty('--uc', color);
    document.body.appendChild(edge); document.body.appendChild(el);
    setTimeout(() => el.remove(), 1250); setTimeout(() => edge.remove(), 600);
  };
  /* ตัวเลขนับถอยหลังกลางจอ: ตัวเลขไล่สี + วงแสงนุ่มขยายออก + ประกายแสงวิ่งออกรอบตัว (ไม่มีเส้นขอบ) · n = 0 แสดงข้อความเริ่ม */
  V.count = function (n, text) {
    document.querySelectorAll('.cnt').forEach(e => e.remove());
    const el = document.createElement('div'); el.className = 'cnt' + (n ? ' n' + n : ' go');
    let sp = ''; const N = n ? 10 : 18;
    for (let i = 0; i < N; i++) sp += `<i style="--a:${Math.round(i / N * 360 + (n * 17) % 36)}deg;--d:${(30 + (i * 37 % 20))}vmin;--s:${6 + (i * 13 % 7)}px"></i>`;
    el.innerHTML = `<span class="gl"></span>${n ? '' : '<span class="bd"></span>'}${sp}<b>${esc(n ? String(n) : (text || 'FIGHT!'))}</b>`;
    document.body.appendChild(el); setTimeout(() => el.remove(), n ? 780 : 1300);
  };
  /* หมดสติ: นับถอยหลังก่อนฟื้น (ผู้ใช้ 9 ธ.ค. 69 "เพิ่มระยะเวลาการตายให้มีนับถอยหลัง 10 วินาที ยิ่งตายครั้งที่ 2 - 3 ยิ่งนานขึ้น")
     downSecs(ครั้งที่) = 10, 15, 20 ... ไม่เกิน 30 วินาที · down(เวลาที่เหลือ, ครั้งที่) เรียกทุกเฟรม เหลือ 0 = ซ่อน */
  V.downSecs = (n) => Math.min(30, 10 + 5 * (Math.max(1, n | 0) - 1));
  V.down = function (left, nth) {
    let el = document.getElementById('downc');
    if (!(left > 0)) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'downc'; el.className = 'downc'; el.innerHTML = '<small></small><b></b><span>วินาที</span>'; document.body.appendChild(el); }
    const n = Math.ceil(left);
    if (el._n !== n) { el._n = n; el.querySelector('b').textContent = n; el.querySelector('small').textContent = 'หมดสติครั้งที่ ' + (nth || 1) + ' · ฟื้นใน'; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  };
  V.banner = function (text, cls) {
    const el = document.createElement('div'); el.className = 'banner ' + (cls || ''); el.textContent = text;
    document.body.appendChild(el); setTimeout(() => el.remove(), 1450);
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  V.esc = esc;

  V.add = (o) => live.push(o);
  V.clear = function () { live.length = 0; pData.forEach(p => p.life = 0); const l = layer(); if (l) l.innerHTML = ''; Phys.clear(); };
  V.update = function (dt, raw) {
    if (!root) return;
    for (let i = live.length - 1; i >= 0; i--) { let keep = true; try { keep = live[i].update(dt, raw); } catch (e) { console.error(e); keep = false; } if (keep === false) live.splice(i, 1); }
    updParticles(dt);
    Phys.update(dt);
  };
  return V;
})();

/* ---- 50-friends.js ---- */
/* ===== เพื่อนตัวกลม: โมเดลมอนสเตอร์ของเกมประถม (Quaternius CC0) มาเล่นบทเพื่อนที่ฮีโร่จิ๋วไปช่วย ไม่มีการต่อสู้ ===== */
const Friends = (() => {
  const CA = (n) => 'CharacterArmature|' + n;
  const WALK = { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), jump: CA('Jump'), yes: CA('Yes'), wave: CA('Wave'), no: CA('No') };
  const FLY = { idle: CA('Flying_Idle'), walk: CA('Flying_Idle'), run: CA('Fast_Flying'), yes: CA('Yes'), no: CA('No') };
  const DINO = (n) => { const A = (x) => 'Armature|' + n + '_' + x; return { idle: A('Idle'), walk: A('Walk'), run: A('Run'), jump: A('Jump'), yes: A('Jump'), no: A('Idle') }; };
  const BLOB = { idle: CA('Idle'), walk: CA('Walk'), run: CA('Walk'), jump: CA('Jump'), dance: CA('Dance'), yes: CA('Yes'), no: CA('No') };
  const D = Monsters.DEFS; Object.keys(D).forEach(k => delete D[k]);
  Object.assign(D, {
    slime: { file: 'Pink_Slime', h: 0.84, rim: '#ffd6ea', clips: BLOB },
    bunny: { file: 'Bunny', h: 1.12, rim: '#ffffff', clips: WALK },
    cactoro: { file: 'Cactoro', h: 0.99, rim: '#e6ffc8', clips: BLOB },
    bee: { file: 'Armabee_Evolved', h: 1.05, rim: '#fff0a8', fly: true, clips: FLY },
    yeti: { file: 'Yeti', h: 1.30, rim: '#dff6ff', clips: WALK },
    hywirl: { file: 'Hywirl', h: 1.18, rim: '#f0d0ff', fly: true, clips: FLY },
    // 10 ธ.ค. 69 ได้จากไข่สุ่มในลานเล่น
    alien: { file: 'Alien', h: 1.15, rim: '#d8ffd0', clips: WALK },
    alpaking: { file: 'Alpaking_Evolved', h: 1.2, rim: '#fff0c8', fly: true, clips: FLY },
    glub: { file: 'Glub_Evolved', h: 1.05, rim: '#d0f0ff', fly: true, clips: FLY },
    goleling: { file: 'Goleling_Evolved', h: 1.1, rim: '#e8e0ff', fly: true, clips: FLY },
    squidle: { file: 'Squidle', h: 1.05, rim: '#ffd8f0', fly: true, clips: FLY },
    tribal: { file: 'Tribal', h: 1.1, rim: '#e0ffd0', fly: true, clips: FLY },
    // 10 ธ.ค. 69 รอบ 2 ครูสั่งมอนสเตอร์เยอะ ๆ: 7 ตัวจากโมเดลเกมมัธยม สีตรงกับภาพเหมือน ตัวเล็กเท่าเพื่อนเดิม
    dragon: { file: 'Dragon_Evolved', h: 1.25, rim: '#ffe0a0', fly: true, clips: { idle: CA('Flying_Idle'), walk: CA('Flying_Idle'), run: CA('Fast_Flying'), yes: CA('Headbutt'), no: CA('HitReact') },
      tint: { Dragon_Main: '#c8401f', Dragon_Secondary: '#ffb648', Dragon_Horn: '#3a2a2a' } },
    mush: { file: 'Mushroom_King', h: 1.2, rim: '#f2d6ff', clips: { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), jump: CA('Jump'), yes: CA('Jump'), no: CA('HitReact') },
      tint: { MushroomKing_Secondary: '#8a3fd0', MushroomKing_Main: '#d2ad86', Orc_Main: '#6f8f3a' } },
    stego: { file: 'Stegosaurus', h: 1.05, rim: '#ffe6b8', center: true, clips: DINO('Stegosaurus'), tint: { LightBrown: '#ecdcb0', DarkBrown: '#5f8f45', Brown: '#e8603a' } },
    trice: { file: 'Triceratops', h: 1.0, rim: '#fff0c8', center: true, clips: DINO('Triceratops'), tint: { LightBrown: '#f2e6c8', Purple: '#5a4fb0', Brown: '#c98a3a' } },
    trex: { file: 'Trex', h: 1.2, rim: '#ffe0a0', center: true, clips: DINO('TRex'), tint: { LightYellow: '#e8cf8a', LightGreen: '#9aae5a', Green: '#4f6f3a', Black: '#1a1a1a', Red: '#c8323c' } },
    raptor: { file: 'Velociraptor', h: 1.05, rim: '#bff6ff', center: true, clips: DINO('Velociraptor'), tint: { LightBrown: '#8fc4e8', Brown: '#2f5f8f', Black: '#14182a' } },
  });
  const F = {};
  F.LIST = [['slime', 'สไลม์ชมพู'], ['bunny', 'กระต่ายขาว'], ['cactoro', 'กระบองเพชรหมวกปีก'], ['bee', 'ผึ้งน้อย'], ['yeti', 'เยติขนฟู'], ['hywirl', 'เจ้าม่วงขี้เล่น']]
    .map(x => ({ id: x[0], th: x[1] }));
  // ทุกตัว (เพื่อนจากบทเรียน 6 ตัวแรก + จากไข่สุ่ม)
  F.ALL = F.LIST.concat([['alien', 'มนุษย์ต่างดาวน้อย'], ['alpaking', 'ราชาอัลปากา'], ['glub', 'ปลาปุ๊กปิ๊ก'], ['goleling', 'หินน้อยใจดี'], ['squidle', 'หมึกน้อย'], ['tribal', 'หน้ากากใบไม้'], ['dragon', 'มังกรน้อย'], ['mush', 'ราชาเห็ด'], ['stego', 'สเตโกหลังหนาม'], ['trice', 'ไทรเซราท็อปส์'], ['trex', 'ทีเร็กซ์ตัวจิ๋ว'], ['raptor', 'แร็พเตอร์สีฟ้า']].map(x => ({ id: x[0], th: x[1] })));
  F.make = async function (id) {
    await Monsters.load(id);
    const m = Monsters.build(id);
    m.play('idle', { loop: true });
    return m;
  };
  return F;
})();

/* ---- 55-voice.js ---- */
/* ===== เสียงพูด: ไฟล์ที่เจนไว้แล้วของชุดหนูน้อย (assets/voice/<ชุด>/<id>.m4a) เล่นต่อกันเป็นลำดับ
   say(ชุด, [id, 250, id, ...]) ตัวเลข = เว้นช่วงกี่มิลลิวินาที · เรียกใหม่ = ตัดเสียงเก่าทิ้ง · ไม่ใช้เสียงสังเคราะห์ของเบราว์เซอร์ ===== */
const Voice = (() => {
  const V = { on: true };
  let token = 0, cur = null;
  const cache = {};
  const key = (set, id) => id.indexOf('/') >= 0 ? id : set + '/' + id;   // id แบบ 'ชุด/รหัส' = ใช้เสียงจากชุดอื่น (บทอ่านคำ/ประโยคอยู่ชุด read)
  const url = (set, id) => 'assets/voice/' + key(set, id) + '.m4a';
  V.preload = (set, ids) => ids.forEach(id => { if (typeof id !== 'string') return; const k = key(set, id); if (!cache[k]) { const a = new Audio(); a.preload = 'auto'; a.src = url(set, id); cache[k] = a; } });
  V.stop = () => { token++; if (cur) { try { cur.pause(); } catch (e) { } cur = null; } };
  V.hook = null;   // hook(id) ตอนเริ่มแต่ละชิ้น · hook('@start') ตอนเริ่มชุด · hook(null) ตอนพูดจบ
  /* 11 ธ.ค. 69 ครูแจ้ง "ตอบแล้ว ยังพูดไม่เสร็จ ข้อต่อไปมาแล้ว": idle() = รอให้ชุดที่กำลังพูดจบเอง (ตาม onended จริง) ก่อนพูดชุดใหม่ */
  let busyP = Promise.resolve();
  V.idle = (cap) => Promise.race([busyP, new Promise(r => setTimeout(r, cap || 15000))]);
  V.say = function (set, seq) { const p = sayRun(set, seq); busyP = p.then(() => {}, () => {}); return p; };
  async function sayRun(set, seq) {
    V.stop(); const my = token;
    if (!V.on) return false;
    if (V.hook) V.hook('@start');
    for (const x of [].concat(seq)) {
      if (my !== token) return false;
      if (typeof x === 'number') { await new Promise(r => setTimeout(r, x)); continue; }
      if (!x) continue;
      const k = key(set, x); const a = cache[k] || (cache[k] = new Audio(url(set, x)));
      if (V.hook) V.hook(k);
      cur = a;
      await new Promise(res => {
        let fin = false; const done = () => { if (fin) return; fin = true; a.onended = a.onerror = null; res(); };
        a.onended = done; a.onerror = () => { console.warn('ไม่มีไฟล์เสียง', k); done(); };
        try { a.currentTime = 0; } catch (e) { }
        const p = a.play(); if (p && p.catch) p.catch(done);
        const iv = setInterval(() => { if (my !== token || fin) { clearInterval(iv); if (!fin) { try { a.pause(); } catch (e) { } done(); } } }, 60);
        setTimeout(done, 9000);
      });
    }
    if (my === token && V.hook) V.hook(null);
    return my === token;
  }
  return V;
})();

/* ---- 60-quiz.js ---- */
/* ===== บทเรียน: สร้างจากเนื้อหาชุดหนูน้อย (KH_DATA) แยก 3 วิชา × 3 ชั้น
   หนึ่งรอบ = หนึ่งบทเรียนสั้น เรียนของใหม่ 3 อย่าง ตามลำดับ "ครูทำให้ดู › ทำด้วยกัน › ทำเอง"
   1) รู้จัก  (teach)  ดู ฟัง แตะเพื่อฟังซ้ำ ยังไม่มีถูกผิด
   2) ฝึกด้วยกัน (guided) ถามของ 3 อย่างนั้น มีตัวช่วยใบ้ให้เอง
   3) ทำเอง (solo)   ถามของ 3 อย่างเดิมด้วยรูปแบบที่ยากขึ้น ไม่มีตัวช่วยจนกว่าจะตอบผิด
   รอบถัดไปเลื่อนไปของ 3 อย่างถัดไป (จำลำดับไว้ในเครื่อง) เด็กจึงได้เรียนครบทั้งชุด ไม่ใช่สุ่มถามซ้ำ ๆ ===== */
const Kq = (() => {
  const Q = {};
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickN = (a, n) => shuffle(a).slice(0, n);
  const T = KH_DATA.thai, N = KH_DATA.num, A = KH_DATA.abc;
  const ids = (D, re) => Object.keys(D.items).filter(k => re.test(k));
  const CONS = ids(T, /^c\d/), VOW = ids(T, /^v_/), WORD = ids(T, /^w\d/);
  const NUM = ids(N, /^n\d/).sort((a, b) => N.items[a].n - N.items[b].n), TNUM = ids(N, /^t\d/).sort((a, b) => N.items[a].n - N.items[b].n);
  const LET = ids(A, /^l_/), VOC = ids(A, /^e_/);
  const obj = () => N.objs[rnd(N.objs.length)];
  /* อ่านคำ/ประโยค (ชุด read): เสียงอ้างเป็น 'read/รหัส' */
  const RD = KH_DATA.read, rv = (id) => 'read/' + id, rw = (w) => RD.words[w], sw = (id) => RD.sents[id].w;
  const wface = (w) => ({ g: w, parts: rw(w).parts });
  const vkey = (w) => (rw(w).parts || []).filter(p => p[1] !== 'c').map(p => p[0]).join('');
  /* ตัวลวงของคำ: สระเดียวกันก่อน (ต่างกันแค่พยัญชนะต้น เด็กต้องอ่านตัวอักษรจริง ไม่ใช่เดาจากรูปสระ) */
  function wordOpts(w, pool, n, face) {
    const same = shuffle(pool.filter(x => x !== w && vkey(x) === vkey(w))), other = shuffle(pool.filter(x => x !== w && vkey(x) !== vkey(w)));
    const order = shuffle([w].concat(same.concat(other).slice(0, n - 1)));
    return { opts: order.map(face), ok: order.indexOf(w) };
  }
  /* ตัวลวงของประโยค: ประโยคประธานเดียวกัน 1 ข้อ (ต้องอ่านทุกคำจึงแยกได้) + ประโยคที่ไม่มีคำซ้ำ · ไม่เอาประโยคที่คำทั้งหมดอยู่ในอีกประโยค (ภาพจะกำกวม) */
  function senOpts(id, pool, n) {
    const A = sw(id), sub = (a, b) => a.every(x => b.indexOf(x) >= 0), share = (x) => sw(x).some(v => A.indexOf(v) >= 0);
    const ok = (x) => x !== id && !sub(sw(x), A) && !sub(A, sw(x)), cand = pool.filter(ok);
    if (cand.length < n - 1) cand.push(...shuffle(Object.keys(RD.sents).filter(x => pool.indexOf(x) < 0 && ok(x))).slice(0, n - 1 - cand.length));
    // ตัวลวงใกล้ = ประธานเดียวกันแต่ทำอย่างอื่น (แม่ นอน / แม่ กิน ข้าว) · ประโยคที่ซ้ำแค่กริยาหรือคำท้ายไม่ใช้ เพราะภาพจะคล้ายกันจนกำกวม (กา บิน / นก บิน)
    const near = shuffle(cand.filter(x => sw(x)[0] === A[0])), far = shuffle(cand.filter(x => !share(x))), rest = shuffle(cand.filter(x => share(x) && sw(x)[0] !== A[0]));
    const order = shuffle([id].concat(near.slice(0, 1).concat(far, near.slice(1), rest).slice(0, n - 1)));
    return { opts: order.map(x => ({ img: RD.sents[x].sc })), ok: order.indexOf(id) };
  }
  const sAu = (id) => rv(RD.sents[id].au || 'sen_' + id);
  const senSay = (id) => [].concat(...sw(id).map((w, i) => i ? [320, rv('w_' + w)] : [rv('w_' + w)]));
  /* ข้อเลือก 1 จากหลายอัน: id = ข้อถูก · pool = ที่มาของตัวลวง · face = หน้าตาตัวเลือก */
  function pick(D, set, id, pool, nOpt, face, step) {
    const it = D.items[id];
    const same = (a, b) => JSON.stringify(face(D.items[a])) === JSON.stringify(face(D.items[b]));
    const wrong = pickN(pool.filter(x => x !== id && !same(x, id)), nOpt - 1);
    const order = shuffle([id].concat(wrong));
    const big = Object.assign({}, it.g != null ? { g: it.g } : {}, it.pic ? { img: it.pic } : {});
    return Object.assign({ set, opts: order.map(x => face(D.items[x])), ok: order.indexOf(id), bigFace: big }, step(it));
  }
  const g = (it) => ({ g: it.g }), img = (it) => ({ img: it.pic });
  // 10 ธ.ค. 69 ครูสั่ง: ข้ออ่าน (read: 1) ห้ามอ่านโจทย์ให้ฟัง ใบ้แค่ชวนอ่านใหม่ ไม่บอกคำตอบ
  const AGAIN = () => RD.say.p_read_again, LOOK = () => RD.say.p_look_again;
  const R = {
    count: (id, pool, n) => pick(N, 'num', id, pool, n, g, it => { const ob = obj(); return { stim: { n: it.n, obj: ob }, bigFace: { g: it.g, cnt: { n: it.n, obj: ob } }, ask: [N.say.n_count], okSay: [N.say.n[it.n]], hint: [N.say.s_hint] }; }),
    hearNum: (id, pool, n) => pick(N, 'num', id, pool, n, g, it => ({ bigFace: { g: it.g, cnt: { n: it.n, obj: it.obj || obj() } }, ask: [N.say.n_listen, 250, N.say.n[it.n]], okSay: [N.say.n[it.n]], hint: [N.say.n[it.n]] })),
    thaiNum: (id, pool, n) => pick(N, 'num', id, pool, n, g, it => ({ read: 1, stim: { g: String(it.ar) }, ask: [N.say.t_match], okSay: [N.say.n[it.n]], hint: [LOOK()] })),
    sum: (a, op, b, nOpt) => {
      const c = op === '+' ? a + b : a - b;
      const wrong = pickN([c - 1, c + 1, c + 2, c - 2].filter(v => v >= 0 && v <= 10 && v !== c), nOpt - 1), order = shuffle([c].concat(wrong));
      return { set: 'num', stim: { sum: [a, op, b], obj: obj() }, bigFace: { g: `${a} ${op === '+' ? '+' : '−'} ${b} = ${c}` }, opts: order.map(v => ({ g: String(v) })), ok: order.indexOf(c),
        ask: [N.say.n[a], 120, op === '+' ? N.say.plus : N.say.minus, 120, N.say.n[b], 200, op === '+' ? N.say.howadd : N.say.howsub], okSay: [N.say.eq, 120, N.say.n[c]], hint: [op === '+' ? N.say.add_intro : N.say.sub_intro] };
    },
    consPic: (id, pool, n) => pick(T, 'thai', id, pool, n, img, it => ({ ask: [T.say.w_listen, 250, it.a], okSay: [it.a], hint: [it.a] })),
    consHear: (id, pool, n) => pick(T, 'thai', id, pool, n, g, it => ({ ask: [T.say.c_listen, 250, it.a], okSay: [it.a], hint: [it.a] })),
    vowHear: (id, pool, n) => pick(T, 'thai', id, pool, n, g, it => ({ ask: [T.say.v_listen, 250, it.snd], okSay: [it.a], hint: [it.snd] })),
    wordPic: (id, pool, n) => pick(T, 'thai', id, pool, n, img, it => ({ ask: [T.say.w_listen, 250, it.a], okSay: [it.spell || it.a], hint: [it.a] })),
    wordRead: (id, pool, n) => pick(T, 'thai', id, pool, n, img, it => ({ read: 1, stim: { g: it.g }, ask: [T.say.w_read], okSay: [it.spell || it.a], hint: [AGAIN()] })),
    vocPic: (id, pool, n) => pick(A, 'abc', id, pool, n, img, it => ({ ask: [A.say.e_listen, 250, it.a], okSay: it.th ? [it.a, 200, A.say.means, 120, it.th] : [it.a], hint: [it.a] })),
    vocRead: (id, pool, n) => pick(A, 'abc', id, pool, n, img, it => ({ read: 1, stim: { g: it.g, small: 1 }, ask: [A.say.e_read], okSay: it.th ? [it.a, 200, A.say.means, 120, it.th] : [it.a], hint: [AGAIN()] })),
    letHear: (id, pool, n) => pick(A, 'abc', id, pool, n, g, it => ({ ask: [A.say.l_listen, 250, it.a], okSay: [it.a], hint: [it.a] })),
    /* ประกอบคำ (แจกลูกด้วยมือ): เห็นภาพ ได้ยินคำ ช่องพยัญชนะต้นว่าง ขว้างบอลไปที่ตัวอักษรที่ใช่ แล้วตัวอักษรเข้าไปเติมช่อง */
    kakaBuild: (w, pool, n) => {
      const P = rw(w).parts, c = P.filter(p => p[1] === 'c').map(p => p[0]).join('');
      const others = shuffle([...new Set(pool.map(x => rw(x).parts.filter(p => p[1] === 'c').map(p => p[0]).join('')))].filter(x => x && x !== c)).slice(0, n - 1);
      const order = shuffle([c].concat(others));
      return { set: 'read', opts: order.map(x => ({ g: x })), ok: order.indexOf(c),
        stim: { build: P.map(p => p[1] === 'c' ? ['', 'slot'] : p), img: rw(w).st }, doneStim: { build: P, img: rw(w).st, fill: 1 }, bigFace: { g: w, parts: P, img: rw(w).st },
        ask: [RD.say.p_build, 300, rv('w_' + w)], okSay: [rv('sp_' + w)], hint: [rv('w_' + w)] };   // ใบ้ = ฟังคำซ้ำ (เดิมสะกดให้ฟัง = บอกพยัญชนะ)
    },
    kakaHear: (w, pool, n) => Object.assign({ set: 'read', bigFace: { g: w, parts: rw(w).parts, img: rw(w).st } }, wordOpts(w, pool, n, wface), { ask: [RD.say.p_w_hear, 250, rv('w_' + w)], okSay: [rv('sp_' + w)], hint: [rv('w_' + w)] }),
    kakaRead: (w, pool, n) => Object.assign({ set: 'read', bigFace: { g: w, parts: rw(w).parts, img: rw(w).st } }, wordOpts(w, pool, n, x => ({ img: rw(x).st })), { read: 1, stim: { g: w, parts: rw(w).parts }, ask: [RD.say.p_w_w2pic], okSay: [rv('sp_' + w)], hint: [AGAIN()] }),
    senPic: (id, pool, n, guided) => Object.assign({ set: 'read', bigFace: { img: RD.sents[id].sc, g: sw(id).join(' '), sen: 1 } }, senOpts(id, pool, n), { read: 1, stim: { g: sw(id).join(' '), sen: 1 },
      ask: [RD.say.p_sen_pic], okSay: [sAu(id)], hint: [AGAIN()] }),   // ไม่อ่านประโยคให้ฟังทั้งสองขั้น
    letPic: (id, pool, n) => pick(A, 'abc', id, pool, n, img, it => ({ read: 1, stim: { g: it.g + ' ' + it.lo }, ask: [A.say.l_read], okSay: [it.isfor], hint: [AGAIN()] }))
  };
  /* ===== 10 ธ.ค. 69 รอบ 2 อังกฤษชุดใหม่: คำศัพท์ 10 หมวด + ประโยคในชีวิตประจำวัน (ภาพ/เสียงชุด eng) =====
     ข้อฟัง = ได้ยินคำ/ประโยคแล้วแตะภาพ · ข้ออ่าน (read) = อ่านเองเงียบๆ ไม่มีเสียงอ่านโจทย์ ใบ้แค่ชวนอ่านใหม่ */
  const E2 = KH_DATA.eng2, ev = (id) => 'eng/' + id, EWD = {}, ESN = {};
  E2.cats.forEach(([n, ws]) => ws.forEach(w => { EWD[w.au] = w; }));
  E2.sents.forEach(([n, ss]) => ss.forEach(s => { ESN[s.id] = s; }));
  (E2.color || []).forEach(s => { ESN[s.id] = s; });
  Q.E2 = { words: EWD, sents: ESN, cats: E2.cats, groups: E2.sents };
  // ชุด eng ใช้คำชม/ตอบผิดของชุด abc + คำสั่งชุดใหม่ (ระบบเกมจำว่าคำสั่งไหนพูดไปแล้ว จะไม่พูดซ้ำทุกข้อ)
  KH_DATA.eng = KH_DATA.eng || { say: Object.assign({}, A.say, { e2_listen: rv('e2_listen'), e2_read: rv('e2_read'), e2_sen_pic: rv('e2_sen_pic'), e2_sen_read: rv('e2_sen_read'), e2_learn: rv('e2_learn'), e2_sen_learn: rv('e2_sen_learn'),
    k_col_hear: rv('k_col_hear'), k_col_read: rv('k_col_read'), k_col_pic: rv('k_col_pic'), k_col_mix: rv('k_col_mix'), k_col_learn: rv('k_col_learn'), k_mix_learn: rv('k_mix_learn') }) };
  /* ===== 10 ธ.ค. 69 รอบ 3 ครูสั่ง "เพิ่มเนื้อเรื่อง สี" (เกาะไทย): ฟังชื่อสี › อ่านชื่อสีเอง › ของในภาพสีอะไร › ผสมสี + ระบายสี/จัดของตามสี (แผงงาน) ===== */
  const CLR = {}; (E2.colors || []).forEach(([id, th, pic]) => { CLR[id] = { id, th: 'สี' + th, pic }; });
  const OBJC = E2.objc || {}, objsOf = (c) => Object.keys(OBJC).filter(o => OBJC[o] === c);
  const cAu = (c) => rv('col_' + c), cface = (c) => ({ img: CLR[c].pic });
  const colOpts = (c, pool, k) => { const order = shuffle([c].concat(pickN(pool.filter(x => x !== c), k - 1))); return { opts: order.map(cface), ok: order.indexOf(c) }; };
  Q.COL = { colors: CLR, objc: OBJC, mix: E2.mix || [] };
  Object.assign(R, {
    colHear: (c, pool, k) => Object.assign({ set: 'eng', bigFace: { img: CLR[c].pic, g: CLR[c].th }, ask: [rv('k_col_hear'), 250, cAu(c)], okSay: [cAu(c)], hint: [cAu(c)] }, colOpts(c, pool, k)),
    colRead: (c, pool, k) => Object.assign({ set: 'eng', read: 1, stim: { g: CLR[c].th }, bigFace: { img: CLR[c].pic, g: CLR[c].th }, ask: [rv('k_col_read')], okSay: [cAu(c)], hint: [AGAIN()] }, colOpts(c, pool, k)),
    colPic: (c, pool, k) => { const os = objsOf(c); if (!os.length) return R.colRead(c, pool, k); const o = os[rnd(os.length)];
      // ตัวลวงต้องไม่ใช่สีที่ใกล้จนเถียงได้ (เช่น ส้ม/เหลือง ของภาพมะม่วง) จึงใช้เฉพาะของที่สีชัดเจน
      return Object.assign({ set: 'eng', stim: { pic: o }, bigFace: { img: o, g: CLR[c].th }, ask: [rv('k_col_pic')], okSay: [cAu(c)], hint: [LOOK()] }, colOpts(c, pool, k)); },
    colMix: (m, k) => { const [a, b, c, au] = m, pool = Object.keys(CLR).filter(x => x !== a && x !== b); const order = shuffle([c].concat(pickN(pool.filter(x => x !== c), k - 1)));
      return { set: 'eng', stim: { mix: [CLR[a].pic, CLR[b].pic] }, bigFace: { mix: [CLR[a].pic, CLR[b].pic, CLR[c].pic] }, opts: order.map(cface), ok: order.indexOf(c), ask: [rv('k_col_mix')], okSay: [rv(au)], hint: [LOOK()] }; }
  });
  const e2opts = (id, pool, k, pic) => { const seen = new Set([pic(id)]), wrong = shuffle(pool).filter(x => !seen.has(pic(x)) && seen.add(pic(x))).slice(0, k - 1), order = shuffle([id].concat(wrong)); return { opts: order.map(x => ({ img: pic(x) })), ok: order.indexOf(id) }; };
  Object.assign(R, {
    e2Pic: (id, pool, k) => Object.assign({ set: 'eng', bigFace: { g: EWD[id].w, img: EWD[id].pic }, ask: [rv('e2_listen'), 250, ev(id)], okSay: [ev(id)], hint: [ev(id)] }, e2opts(id, pool, k, x => EWD[x].pic)),
    e2Read: (id, pool, k) => Object.assign({ set: 'eng', read: 1, stim: { g: EWD[id].w, small: 1 }, bigFace: { g: EWD[id].w, img: EWD[id].pic }, ask: [rv('e2_read')], okSay: [ev(id)], hint: [AGAIN()] }, e2opts(id, pool, k, x => EWD[x].pic)),
    e2Sen: (id, pool, k, hear) => Object.assign({ set: 'eng', bigFace: { img: ESN[id].pic, g: ESN[id].t, sen: 1 } }, e2opts(id, pool, k, x => ESN[x].pic),
      hear ? { ask: [rv('e2_sen_pic'), 250, ev(id)], okSay: [ev(id)], hint: [ev(id)] } : { read: 1, stim: { g: ESN[id].t, sen: 1 }, ask: [rv('e2_sen_read')], okSay: [ev(id)], hint: [AGAIN()] })
  });
  /* ===== 10 ธ.ค. 69 รอบ 2 ครูสั่ง: คณิตจบที่บวกลบเลข 2 หลัก (มีทด มียืม) และอ่านเลขได้ถึง 1000 =====
     ค่าประจำหลักแสดงเป็น แผ่นร้อย แท่งสิบ ก้อนหน่วย (pv) · ตั้งบวกตั้งลบแนวตั้ง (col) ทำทีละหลัก */
  const DIG = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
  const thw = (n) => { if (n === 1000) return 'หนึ่งพัน'; if (!n) return DIG[0]; const h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), o = n % 10; let s = '';
    if (h) s += DIG[h] + 'ร้อย'; if (t) s += (t === 1 ? '' : t === 2 ? 'ยี่' : DIG[t]) + 'สิบ'; if (o) s += o === 1 && (t || h) ? 'เอ็ด' : DIG[o]; return s; };
  Q.thw = thw;
  /* เสียงอ่านเลข: ถึง 99 ใช้เสียงเลขทั้งคำ · ร้อยขึ้นไป = เสียง "สามร้อย" ต่อด้วยเสียงเลขที่เหลือ */
  const numSay = (n) => n < 100 ? [N.say.n[n]] : n >= 1000 ? [rv('h_10')] : [rv('h_' + Math.floor(n / 100))].concat(n % 100 ? [40, N.say.n[n % 100]] : []);
  const pvOf = (n) => n >= 1000 ? [10, 0, 0] : [Math.floor(n / 100), Math.floor(n % 100 / 10), n % 10];
  const near = (n, cands, k) => { const out = []; cands.forEach(v => { if (v !== n && v >= 1 && v <= 1000 && out.indexOf(v) < 0) out.push(v); }); return shuffle(out).slice(0, k); };
  const numFoils = (n, k) => { const t = Math.floor(n % 100 / 10), o = n % 10, h = Math.floor(n / 100), swap = h * 100 + o * 10 + t;
    const pri = near(n, [swap, swap !== n ? swap : n + 10], 1), rest = near(n, [n + 10, n - 10, n + 1, n - 1, n >= 100 ? n + 100 : n + 2, n >= 100 ? n - 100 : n - 2].filter(v => pri.indexOf(v) < 0), k - pri.length);
    return pri.concat(rest).slice(0, k); };
  const numQ = (n, k, face) => { const order = shuffle([n].concat(numFoils(n, k - 1))); return { opts: order.map(face), ok: order.indexOf(n) }; };
  Object.assign(R, {
    pvCount: (n, k) => Object.assign({ set: 'num', stim: { pv: pvOf(n) }, bigFace: { g: String(n), pv: pvOf(n) }, ask: [rv('m_pv_ask')], okSay: numSay(n), hint: [rv(n >= 100 ? 'm_h_learn' : 'm_pv_learn')] }, numQ(n, k, v => ({ g: String(v) }))),
    pvHear: (n, k) => Object.assign({ set: 'num', bigFace: { g: String(n), pv: pvOf(n) }, ask: [rv('m_hear'), 250].concat(numSay(n)), okSay: numSay(n), hint: numSay(n) }, numQ(n, k, v => ({ g: String(v) }))),
    pvRead: (n, k) => Object.assign({ set: 'num', read: 1, stim: { g: String(n) }, bigFace: { g: thw(n), sub: String(n) }, ask: [rv('m_read')], okSay: numSay(n), hint: [LOOK()] }, numQ(n, k, v => ({ g: thw(v) }))),
    col: (a, op, b, k) => {
      const c = op === '+' ? a + b : a - b, ao = a % 10, bo = b % 10, carry = op === '+' ? ao + bo >= 10 : ao < bo;
      // ตัวลวง = ข้อผิดที่เด็กทำบ่อย: ลืมทด (ได้น้อยไป 10) · ลืมยืม (เอาเลขมากลบเลขน้อยในหลักหน่วย) · ผิดหลักหน่วย 1
      const forgot = op === '+' ? c - 10 : (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + Math.abs(ao - bo);
      const cand = (carry ? [forgot] : [c + 10]).concat([c + 1, c - 1, c + 10, c - 10]).filter(v => v !== c && v >= 0 && v <= 99);
      const order = shuffle([c].concat([...new Set(cand)].slice(0, k - 1)));
      return { set: 'num', stim: { col: [a, op, b] }, bigFace: { col: [a, op, b], res: c }, opts: order.map(v => ({ g: String(v) })), ok: order.indexOf(c),
        ask: [N.say.n[a], 120, op === '+' ? N.say.plus : N.say.minus, 120, N.say.n[b], 250, rv('m_col_ask')], okSay: [N.say.n[a], 100, op === '+' ? N.say.plus : N.say.minus, 100, N.say.n[b], 120, N.say.eq, 100, N.say.n[c]],
        hint: [rv(carry ? (op === '+' ? 'm_carry_hint' : 'm_borrow_hint') : 'm_col_hint')] };
    }
  });
  /* โจทย์ตั้งบวก/ลบเลข 2 หลัก: carry = มีทด/มียืม · ผลลัพธ์ไม่เกิน 99 (มีเสียงอ่านครบ) */
  function cols(op, carry, n) {
    const out = []; let guard = 0;
    while (out.length < n && guard++ < 500) {
      const at = 1 + rnd(8), bt = 1 + rnd(8), ao = rnd(10), bo = rnd(10), a = at * 10 + ao, b = bt * 10 + bo;
      if (op === '+') { if ((ao + bo >= 10) !== carry || at + bt + (carry ? 1 : 0) > 9) continue; }
      else { if ((ao < bo) !== carry || at - bt - (carry ? 1 : 0) < 1) continue; }
      if (!out.some(x => x[0] === a && x[1] === b)) out.push([a, b]);
    }
    return out;
  }
  const countSeq = (n) => { const s = []; for (let i = 1; i <= n; i++) { s.push(N.say.n[i]); if (i < n) s.push(90); } return s; };
  /* ชนิดเนื้อหา: หน้าการ์ดตอนสอน + เสียงสอน + รูปแบบคำถามของขั้นฝึกด้วยกันและขั้นทำเอง */
  const KIND = {
    num: { set: 'num', intro: () => [N.say.n_learn],
      teach: (id) => { const it = N.items[id]; return { face: { g: it.g, cnt: { n: it.n, obj: it.obj || obj() } }, say: it.n <= 5 ? countSeq(it.n) : [N.say.n[it.n]] }; },
      guided: (id, u, n) => R.count(id, u.pool, n), solo: (id, u, n, i) => i % 2 ? R.count(id, u.pool, n) : R.hearNum(id, u.pool, n) },
    tnum: { set: 'num', intro: () => [N.say.t_intro],
      teach: (id) => { const it = N.items[id]; return { face: { g: it.g, sub: String(it.ar) }, say: [N.say.n[it.n]] }; },
      guided: (id, u, n) => R.thaiNum(id, u.pool, n), solo: (id, u, n) => R.thaiNum(id, u.pool, n) },
    cons: { set: 'thai', intro: () => [T.say.learn],
      teach: (id) => { const it = T.items[id]; return { face: { g: it.g, img: it.pic }, say: [it.a] }; },
      guided: (id, u, n) => R.consPic(id, u.pool, n), solo: (id, u, n) => R.consHear(id, u.pool, n) },
    vow: { set: 'thai', intro: () => [T.say.learn],
      teach: (id) => { const it = T.items[id]; return { face: { g: it.g }, say: [it.a, 200, it.snd] }; },
      guided: (id, u, n) => R.vowHear(id, u.pool, n), solo: (id, u, n) => R.vowHear(id, u.pool, n) },
    word: { set: 'thai', intro: () => [T.say.w_learn],
      teach: (id) => { const it = T.items[id]; return { face: { g: it.g, img: it.pic }, say: [it.spell || it.a] }; },
      guided: (id, u, n) => R.wordPic(id, u.pool, n), solo: (id, u, n) => R.wordRead(id, u.pool, n) },
    voc: { set: 'abc', intro: () => [A.say.learn],
      teach: (id) => { const it = A.items[id]; return { face: { g: it.g, img: it.pic }, say: it.th ? [it.a, 200, A.say.means, 120, it.th] : [it.a] }; },
      guided: (id, u, n) => R.vocPic(id, u.pool, n), solo: (id, u, n) => u.read ? R.vocRead(id, u.pool, n) : R.vocPic(id, u.pool, n) },
    /* อ่านคำแม่ ก กา แบบแจกลูก: ครูสะกดให้ฟัง (ตอ อา ตา) › ฟังแล้วหาคำ › อ่านเองแล้วหาภาพ */
    kaka: { set: 'read', intro: () => [RD.say.p_w_learn],
      teach: (w) => ({ face: { g: w, parts: rw(w).parts, img: rw(w).st }, say: [rv('sp_' + w)] }),
      guided: (w, u, n, i) => i % 2 || rw(w).parts.filter(p => p[1] === 'c').length > 1 ? R.kakaHear(w, u.pool, n) : R.kakaBuild(w, u.pool, n), solo: (w, u, n) => R.kakaRead(w, u.pool, n) },
    /* 10 ธ.ค. 69 คลังคำเพิ่ม (คำจากเกมอ่าน): ฟังครูสะกด › ฟังแล้วหาคำ › อ่านเองแล้วหาภาพ (ไม่มีขั้นเติมตัวอักษร เพราะคำมีวรรณยุกต์/ตัวสะกด) */
    rword: { set: 'read', intro: () => [RD.say.p_w_learn],
      teach: (w) => ({ face: { g: w, parts: rw(w).parts, img: rw(w).st }, say: [rv('sp_' + w)] }),
      guided: (w, u, n) => R.kakaHear(w, u.pool, n), solo: (w, u, n) => R.kakaRead(w, u.pool, n) },
    /* อ่านประโยค: ครูอ่านทีละคำแล้วอ่านทั้งประโยค › อ่านพร้อมครูแล้วหาภาพ › อ่านเองแล้วหาภาพ */
    sen: { set: 'read', intro: () => [RD.say.p_sen_learn],
      teach: (id) => ({ face: { img: RD.sents[id].sc, g: sw(id).join(' '), sen: 1 }, say: senSay(id).concat([550, sAu(id)]) }),
      guided: (id, u, n) => R.senPic(id, u.pool, n, true), solo: (id, u, n) => R.senPic(id, u.pool, n, false) },
    /* ค่าประจำหลัก: ดูแผ่น แท่ง ก้อน + ฟังครูอ่าน › นับแล้วหาตัวเลข › ฟังแล้วหาตัวเลข / อ่านตัวเลขแล้วหาคำอ่าน (อ่านเอง) */
    pv: { set: 'num', intro: (u) => [rv(u && u.hund ? 'm_h_learn' : 'm_pv_learn')],
      teach: (n) => ({ face: { g: String(n), pv: pvOf(n), sub: thw(n) }, say: numSay(n) }),
      guided: (n, u, k) => R.pvCount(n, k), solo: (n, u, k, i) => i % 2 ? R.pvRead(n, k) : R.pvHear(n, k) },
    clr: { set: 'eng', intro: () => [rv('k_col_learn')],
      teach: (c) => ({ face: { img: CLR[c].pic, g: CLR[c].th }, say: [cAu(c), 500, cAu(c)] }),
      guided: (c, u, n) => R.colHear(c, u.pool, n), solo: (c, u, n, i) => i % 2 ? R.colRead(c, u.pool, n) : R.colPic(c, u.pool, n) },
    ev: { set: 'eng', intro: () => [rv('e2_learn')],
      teach: (id) => ({ face: { g: EWD[id].w, img: EWD[id].pic }, say: [ev(id), 500, ev(id)] }),
      guided: (id, u, n) => R.e2Pic(id, u.pool, n), solo: (id, u, n) => R.e2Read(id, u.pool, n) },
    es: { set: 'eng', intro: () => [rv('e2_sen_learn')],
      teach: (id) => ({ face: { img: ESN[id].pic, g: ESN[id].t, sen: 1 }, say: [ev(id), 600, ev(id)] }),
      guided: (id, u, n) => R.e2Sen(id, u.pool, n, true), solo: (id, u, n) => R.e2Sen(id, u.pool, n, false) },
    let: { set: 'abc', intro: () => [A.say.learn],
      teach: (id) => { const it = A.items[id]; return { face: { g: it.g + ' ' + it.lo, img: it.pic }, say: [it.a, 250, it.isfor] }; },
      guided: (id, u, n) => R.letHear(id, u.pool, n), solo: (id, u, n) => u.pic ? R.letPic(id, u.pool, n) : R.letHear(id, u.pool, n) }
  };
  const nums = (L, a, b) => L.filter(k => N.items[k].n >= a && N.items[k].n <= b);
  /* ===== หลักสูตร (10 ธ.ค. 69 ครูสั่งจัดใหม่ทั้งหมด เรียงจากง่ายไปยาก ไม่วนซ้ำ) =====
     ไทย พยัญชนะ › สระ › คำแม่ ก กา › คำมีวรรณยุกต์ › ประโยคแม่ ก กา › คำมีตัวสะกด › คำ 2 พยางค์ › ประโยคมีตัวสะกด › ประโยคยาว › อ่านเรื่อง (ปลายทาง)
     คณิต นับ 1 ถึง 5 › นับ 6 ถึง 10 › เลขไทย › บวก › ลบ · อังกฤษ คำศัพท์ › ตัวอักษร › ตัวอักษรกับคำ › อ่านคำศัพท์
     ทุกบทมี t = เรื่อง และ s = สิ่งที่เรียน แสดงบนแผนที่ */
  const chunk = (a, n) => { n = n || 3; const o = []; for (let i = 0; i < a.length; i += n) o.push(a.length - i >= n ? a.slice(i, i + n) : a.slice(Math.max(0, a.length - n))); return o; };
  const sp = (a) => a.join(' ');
  const W = (t, arr, k, pool) => chunk(arr).map(its => ({ k: k || 'rword', its, pool: pool || arr, t, s: sp(its) }));
  const SEN = (t, arr) => chunk(arr).map((its) => ({ k: 'sen', its, pool: arr, t, s: sw(its[0]).join(' ') }));   // ป้ายบนแผนที่ = ประโยคแรกของบท
  const VW = (ids) => ({ k: 'vow', its: ids, pool: VOW, t: 'สระ', s: sp(ids.map(x => T.items[x].g)) });
  const OPEN = ['ตา', 'กา', 'ขา', 'นา', 'ยา', 'ชา', 'ลา', 'หมา', 'ปลา', 'ปู', 'งู', 'หู', 'หมู', 'หนู', 'ครู', 'ผี', 'ปี', 'สี', 'โบ', 'แพ', 'เท', 'มือ', 'เสือ', 'เรือ', 'หมี', 'คอ', 'หมอ',
    'ไฟ', 'ใบ', 'เตา', 'เสา', 'เขา', 'เจอ', 'แพะ', 'แกะ', 'เกาะ', 'พระ', 'เงาะ', 'ดำ', 'วัว', 'หัว', 'บัว'];
  const K2 = (its) => ({ k: 'kaka', its, pool: OPEN, t: 'คำแม่ ก กา', s: sp(its) });
  const TONE = ['ไก่', 'ไข่', 'แม่', 'พ่อ', 'พี่', 'ปู่', 'ป่า', 'ขี่', 'เต่า', 'ข่า', 'ค่า', 'เก่า', 'เสื่อ', 'ใหญ่', 'โต๊ะ', 'ม้า', 'ป้า', 'น้า', 'ผ้า', 'ห้า', 'ฟ้า', 'น้ำ', 'ตู้', 'เท้า', 'เสื้อ', 'เก้า', 'ซื้อ', 'หม้อ', 'หญ้า', 'ไหว้'];
  const FIN = [['แม่ กง', ['ลิง', 'ยุง', 'ถุง', 'ลุง', 'ทาง', 'หาง', 'ยาง', 'ธง', 'สูง', 'แดง', 'ช้าง', 'ผึ้ง', 'น้อง', 'วิ่ง', 'นั่ง', 'มุ้ง', 'กุ้ง', 'ล้าง', 'แปรง', 'เตียง', 'กวาง', 'เหลือง']],
    ['แม่ กม', ['ดม', 'ลม', 'นม', 'ตาม', 'ผม', 'ชาม', 'ส้ม', 'ร่ม', 'ดื่ม']], ['แม่ เกย', ['ยาย', 'สาย', 'ลอย', 'ควาย', 'กล้วย', 'ถ้วย']],
    ['แม่ เกอว', ['ดาว', 'ขาว', 'ยาว', 'แมว', 'แถว', 'หิว', 'เอว', 'ข้าว', 'คิ้ว', 'นิ้ว', 'ถั่ว', 'เขียว']],
    ['แม่ กน', ['จาน', 'กิน', 'ดิน', 'หิน', 'บิน', 'ยืน', 'นอน', 'พาน', 'ฟัน', 'แขน', 'สวน', 'ฝน', 'เดิน', 'หมอน', 'เย็น', 'เพื่อน', 'บ้าน', 'อ่าน', 'เล่น', 'ช้อน', 'ร้อน', 'เขียน']],
    ['แม่ กก', ['ปาก', 'มาก', 'ลูก', 'ผูก', 'นก', 'ผัก', 'เด็ก', 'พริก', 'หมวก', 'ปลูก', 'เล็ก']], ['แม่ กด', ['มีด', 'พูด', 'ปิด', 'แปด', 'มด', 'วัด', 'ตัด', 'เป็ด', 'กวาด', 'รถ']],
    ['แม่ กบ', ['กบ', 'ดาบ', 'อาบ', 'ชอบ', 'ตอบ', 'จับ', 'หยิบ', 'รูป']]];
  const TWO = ['ต้นไม้', 'ดอกไม้', 'ทะเล', 'ภูเขา', 'รถไฟ', 'สิงโต', 'แตงโม', 'ส้มโอ', 'ลำไย', 'มะลิ', 'มะเขือ', 'มะขาม', 'มะม่วง', 'มะพร้าว', 'มะละกอ', 'ชมพู่', 'ผักชี', 'ดินสอ', 'หนังสือ', 'เก้าอี้', 'ประตู',
    'ตะกร้า', 'ที่นอน', 'ผ้าห่ม', 'ตู้เย็น', 'กางเกง', 'กระเป๋า', 'ของเล่น', 'นกแก้ว', 'กระต่าย', 'กุหลาบ', 'หัวเข่า', 'ชาวนา', 'ตำรวจ', 'นักเรียน', 'โรงเรียน', 'ร้องเพลง', 'ร้องไห้', 'กระโดด', 'ไข่เจียว', 'ก๋วยเตี๋ยว'];
  const NI = (n) => 'n' + n, TI = (n) => 't' + n, NG = (n) => N.items['n' + n].g, TG = (n) => N.items['t' + n].g;
  const NU = (t, ns, max) => ({ k: 'num', its: ns.map(NI), pool: nums(NUM, 1, max), t, s: sp(ns.map(NG)) });
  const TN = (t, ns, max) => ({ k: 'tnum', its: ns.map(TI), pool: nums(TNUM, 1, max), t, s: sp(ns.map(TG)) });
  const PV = (t, ns, hund) => ({ k: 'pv', its: ns, hund, t, s: sp(ns.map(String)) });
  const COL = (op, carry) => ({ k: 'col', op, carry, t: op === '+' ? (carry ? 'มีทด' : 'ไม่มีทด') : (carry ? 'มียืม' : 'ไม่มียืม'), s: op === '+' ? (carry ? '47 + 35' : '23 + 41') : (carry ? '52 − 17' : '68 − 25') });
  const SUM = (op, max) => ({ k: 'sum', op, max, t: op === '+' ? 'การบวก' : 'การลบ', s: 'ไม่เกิน ' + max });
  const CAT = [['สัตว์', ['e_cat', 'e_dog', 'e_bird', 'e_fish']], ['อาหาร', ['e_apple', 'e_banana', 'e_egg', 'e_milk']], ['ร่างกาย', ['e_eyes', 'e_nose', 'e_mouth', 'e_hands']],
    ['สิ่งของ', ['e_ball', 'e_car', 'e_book', 'e_hat']], ['สี', ['e_red', 'e_blue', 'e_yellow', 'e_green']]];
  const EG = (ids) => sp(ids.map(x => A.items[x].g));
  const VC = (t, ids, x) => Object.assign({ k: 'voc', its: ids, pool: VOC, t, s: EG(ids) }, x || {});
  const LT = (t, x) => chunk(LET).map(its => Object.assign({ k: 'let', its, pool: LET, t, s: EG(its) }, x || {}));
  /* 10 ธ.ค. 69 ครูสั่ง: แบ่งแค่วิชากับเรื่อง ไม่แบ่งชั้น · เรื่องเรียงตามลำดับการเรียนรู้ · o = จำนวนตัวเลือก (เรื่องแรกของวิชา 2 ตัวเลือก)
     t ของบท = หัวข้อย่อยในเรื่อง (เช่น มาตรา หมวดคำศัพท์) ว่างได้ */
  const chunk3 = (a) => { const o = []; for (let i = 0; i + 3 <= a.length; i += 3) o.push(a.slice(i, i + 3)); return o; };
  /* ชุดฝึกลากวาง/เขียน (เล่นบนแผงงาน 89-ework.js ไม่ใช่การ์ดบนพาหนะ) */
  const EW_SPELL = [['สัตว์', ['pig', 'cow', 'bee', 'duck']], ['อาหาร', ['egg', 'cake', 'milk', 'rice']], ['ร่างกาย', ['eyes', 'nose', 'hair', 'feet']], ['ของใช้', ['pen', 'book', 'bag', 'glue']],
    ['ของเล่น', ['ball', 'doll', 'kite', 'car']], ['สี', ['red', 'blue', 'pink', 'green']], ['ครอบครัว', ['baby', 'father', 'mother', 'sister']], ['ท่าทาง', ['run', 'jump', 'sing', 'swim']],
    ['สัตว์', ['fish', 'frog', 'lion', 'goat']], ['อาหาร', ['apple', 'bread', 'juice', 'mango']]];
  const EW_WRITE = [['สัตว์', ['pig', 'cow', 'bee']], ['อาหาร', ['egg', 'cake', 'milk']], ['ของเล่น', ['ball', 'car', 'kite']], ['สี', ['red', 'blue', 'pink']],
    ['ร่างกาย', ['eyes', 'nose', 'hands']], ['ท่าทาง', ['run', 'sit', 'eat']], ['ครอบครัว', ['baby', 'mother', 'father']], ['ความรู้สึก', ['happy', 'sad', 'tired']]];
  const EW_SENT = [['ทักทาย', ['good_morning', 'thank_you', 'nice_to_meet_you']], ['ความรู้สึก', ['i_am_happy', 'i_am_hungry', 'i_am_sleepy']], ['แนะนำตัว', ['my_name_is_ann', 'this_is_my_mother', 'i_love_my_family']],
    ['ชอบ ไม่ชอบ', ['i_like_apples', 'i_like_milk', 'i_do_not_like_eggs']], ['นี่คืออะไร', ['this_is_a_ball', 'this_is_a_kite', 'these_are_books']], ['สีและรูปทรง', ['it_is_red', 'it_is_blue', 'it_is_a_star']],
    ['ทำอะไรได้', ['i_can_run', 'i_eat_rice', 'wash_your_hands']], ['ร่างกายของฉัน', ['touch_your_nose', 'i_have_two_eyes', 'i_have_ten_fingers']]];
  const NT = (a) => a.map(u => Object.assign({}, u, { t: '' }));
  const TOP = {
    thai: [
      { n: 'พยัญชนะ', o: 2, ls: chunk(CONS).map(its => ({ k: 'cons', its, pool: CONS, t: '', s: sp(its.map(x => T.items[x].g)) })) },
      { n: 'สระ', ls: NT([VW(['v_aa', 'v_ii', 'v_uu']), VW(['v_oo', 'v_ee', 'v_aae']), VW(['v_ai2', 'v_ai1', 'v_ao']), VW(['v_a', 'v_i', 'v_u'])]) },
      { n: 'คำแม่ ก กา', ls: NT([['ตา', 'กา', 'ขา'], ['นา', 'ยา', 'ชา'], ['ลา', 'หมา', 'ปลา'], ['ปู', 'งู', 'หู'], ['หมู', 'หนู', 'ครู'], ['ผี', 'ปี', 'สี'], ['โบ', 'แพ', 'เท'], ['มือ', 'เสือ', 'เรือ'],
        ['หมี', 'คอ', 'หมอ'], ['ไฟ', 'ใบ', 'เตา'], ['เสา', 'เขา', 'เจอ'], ['แพะ', 'แกะ', 'เกาะ'], ['พระ', 'เงาะ', 'ดำ'], ['วัว', 'หัว', 'บัว']].map(K2)) },
      { n: 'คำมีวรรณยุกต์', ls: NT(W('', TONE)) },
      { n: 'ประโยคแม่ ก กา', ls: NT(SEN('', RD.s0)) },
      { n: 'คำมีตัวสะกด', ls: [].concat(...FIN.map(f => W(f[0], f[1]))) },
      { n: 'คำ 2 พยางค์', ls: NT(W('', TWO)) },
      { n: 'ประโยคมีตัวสะกด', ls: NT(SEN('', RD.sF)) },
      { n: 'ประโยคยาว', ls: NT(SEN('', RD.sL || [])) },
      { n: 'อ่านเรื่อง', ls: (RD.stories || []).map(x => ({ k: 'story', id: x.id, t: '', s: x.title.replace(/ /g, '') })) },
      // 10 ธ.ค. 69 รอบ 3 ครูสั่ง "เพิ่มเนื้อเรื่อง สี" (ต่อท้าย บทเดิมไม่เลื่อน)
      { n: 'สี', ls: [['red', 'yellow', 'blue', 'สีหลัก'], ['green', 'orange', 'purple', 'สีรอง'], ['pink', 'brown', 'white', 'สีรอบตัว'], ['black', 'orange', 'green', 'ทบทวนสี']]
          .map(a => ({ k: 'clr', its: a.slice(0, 3), pool: Object.keys(CLR), t: a[3], s: a.slice(0, 3).map(c => CLR[c].th).join(' ') }))
          .concat([{ k: 'mix', t: 'ผสมสี', s: 'แดง + เหลือง' },
            { k: 'ew', ew: 'paint', its: ['apple', 'banana', 'frog', 'grapes'], t: 'ระบายสี', s: 'แอปเปิล กล้วย กบ องุ่น' },
            { k: 'ew', ew: 'sort', its: [['red', 'yellow'], ['green', 'white'], ['brown', 'orange']], t: 'จัดของตามสี', s: 'สองตะกร้า' },
            { k: 'ew', ew: 'paint', its: ['tiger', 'pig', 'bird', 'monkey'], t: 'ระบายสี', s: 'เสือ หมู นก ลิง' },
            { k: 'ew', ew: 'sort', its: [['brown', 'white', 'orange'], ['red', 'yellow', 'blue'], ['pink', 'green', 'white']], t: 'จัดของตามสี', s: 'สามตะกร้า' }]) }
    ],
    math: [
      { n: 'นับเลข 1 ถึง 5', o: 2, ls: NT([NU('', [1, 2, 3], 5), NU('', [2, 3, 4], 5), NU('', [3, 4, 5], 5), NU('', [5, 1, 3], 5), NU('', [2, 4, 1], 5), NU('', [4, 5, 2], 5)]) },
      { n: 'นับเลข 6 ถึง 10', ls: NT([NU('', [6, 7, 8], 10), NU('', [8, 9, 10], 10), NU('', [6, 9, 7], 10), NU('', [2, 7, 10], 10), NU('', [4, 6, 9], 10), NU('', [3, 8, 10], 10)]) },
      { n: 'เลขไทย', ls: NT([TN('', [1, 2, 3], 5), TN('', [3, 4, 5], 5), TN('', [5, 2, 4], 5), TN('', [6, 7, 8], 10), TN('', [8, 9, 10], 10), TN('', [2, 7, 10], 10)]) },
      { n: 'การบวก', ls: [SUM('+', 5), SUM('+', 5), SUM('+', 10), SUM('+', 10)].map(u => Object.assign(u, { t: '' })) },
      { n: 'การลบ', ls: [SUM('-', 5), SUM('-', 5), SUM('-', 10), SUM('-', 10)].map(u => Object.assign(u, { t: '' })) },
      { n: 'เลข 11 ถึง 100', ls: [[11, 15, 19], [20, 30, 40], [23, 37, 45], [52, 68, 71], [84, 96, 100], [33, 58, 79]].map(ns => PV('', ns)) },
      { n: 'อ่านเลขถึง 1000', ls: [[100, 200, 300], [120, 250, 408], [365, 512, 690], [700, 850, 999], [1000, 444, 609]].map(ns => PV('', ns, 1)) },
      { n: 'บวกเลข 2 หลัก', ls: [COL('+', false), COL('+', false), COL('+', true), COL('+', true)] },
      { n: 'ลบเลข 2 หลัก', ls: [COL('-', false), COL('-', false), COL('-', true), COL('-', true)] }
    ],
    eng: [
      { n: 'คำศัพท์', o: 2, ls: [].concat(...CAT.map(c => [VC(c[0], c[1].slice(0, 3)), VC(c[0], c[1].slice(1, 4))])) },
      { n: 'ตัวอักษร A ถึง Z', ls: NT(LT('')) },
      { n: 'ตัวอักษรกับคำ', ls: NT(LT('', { pic: 1 })) },
      { n: 'อ่านคำศัพท์', ls: [].concat(...CAT.map(c => [VC(c[0], c[1].slice(0, 3), { read: 1 }), VC(c[0], c[1].slice(1, 4), { read: 1 })])) },
      // 10 ธ.ค. 69 รอบ 2 (ต่อท้ายเพื่อไม่ให้ความก้าวหน้าเดิมของเด็กเลื่อน): คำศัพท์รอบตัว › สะกดคำ › เขียนคำ › ประโยค › แต่งประโยค
      { n: 'คำศัพท์รอบตัว', ls: [].concat(...E2.cats.map(([n, ws]) => chunk3(ws.map(w => w.au)).slice(0, ws.length > 12 ? 3 : 2).map(its => ({ k: 'ev', its, pool: ws.map(w => w.au), t: n, s: sp(its.map(x => EWD[x].w)) })))) },
      { n: 'สะกดคำ', ls: EW_SPELL.map(([t, its]) => ({ k: 'ew', ew: 'spell', its, t, s: sp(its.map(x => EWD[x].w)) })) },
      { n: 'เขียนคำ', ls: EW_WRITE.map(([t, its]) => ({ k: 'ew', ew: 'write', its, t, s: sp(its.map(x => EWD[x].w)) })) },
      { n: 'ประโยคในชีวิตประจำวัน', ls: [].concat(...E2.sents.map(([n, ss]) => chunk3(ss.map(s => s.id)).slice(0, 2).map(its => ({ k: 'es', its, pool: ss.map(s => s.id), t: n, s: ESN[its[0]].t })))) },
      { n: 'แต่งประโยค', ls: EW_SENT.map(([t, its]) => ({ k: 'ew', ew: 'sent', its, t, s: ESN[its[0]].t })) },
      // 10 ธ.ค. 69 รอบ 3 เรื่องสี: คำศัพท์สี › ประโยค It is ... › แต่งประโยค
      { n: 'สีในภาษาอังกฤษ', ls: [['red', 'yellow', 'blue'], ['green', 'orange', 'purple'], ['pink', 'brown', 'black']].map(its => ({ k: 'ev', its, pool: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'pink', 'brown', 'black', 'white', 'gray'], t: 'คำศัพท์สี', s: sp(its) }))
        .concat([['it_is_red', 'it_is_blue', 'it_is_green'], ['it_is_yellow', 'it_is_pink', 'it_is_brown']].map(its => ({ k: 'es', its, pool: (E2.color || []).map(s => s.id), t: 'ประโยค It is', s: ESN[its[0]].t })))
        .concat([{ k: 'ew', ew: 'sent', its: ['it_is_red', 'it_is_purple', 'it_is_orange'], t: 'แต่งประโยค', s: 'It is red.' }]) }
    ]
  };
  /* รายการบทเรียงต่อกันทั้งวิชา (บทที่ L ของวิชา) + เรื่องของแต่ละบท */
  const FLAT = {};
  Object.keys(TOP).forEach(k => { FLAT[k] = []; let st = 0; TOP[k].forEach((tp, ti) => { tp.start = st; tp.count = tp.ls.length; st += tp.count; tp.ls.forEach(u => FLAT[k].push(Object.assign({ ti, o: tp.o || 3 }, u))); }); });
  Q.SUBJ = { math: { th: 'เกาะคณิต', set: 'num', theme: 'MATH', color: '#ff7aa8' }, thai: { th: 'เกาะภาษาไทย', set: 'thai', theme: 'DT', color: '#ffb020' }, eng: { th: 'เกาะอังกฤษ', set: 'abc', theme: 'IT', color: '#38b6ff' } };
  function sums(op, max, n) {
    const out = []; let guard = 0;
    while (out.length < n && guard++ < 100) {
      let a, b; if (op === '+') { const c = 2 + rnd(max - 1); a = 1 + rnd(c - 1); b = c - a; } else { a = 2 + rnd(max - 1); b = 1 + rnd(a - 1); }
      if (!out.some(x => x[0] === a && x[1] === b)) out.push([a, b]);
    }
    return out;
  }
  /* ของให้หัดเขียนของแต่ละบท · 17 ธ.ค. 69 ครูแจ้ง "ตอนเขียนมันไม่ครบบทเรียน เช่น ABC มีแค่ AB และคำต่าง ๆ ด้วย" (เดิมตัดเหลือ 2 ตัว หรือ 1 คำ)
     ต้องเขียนครบทุกอย่างที่บทนั้นสอน: ตัวอักษร ตัวเลข คำ = ทุกข้อ · ประโยค = ทุกคำของทุกประโยค ทีละคำ (คำซ้ำเขียนครั้งเดียว) · au = เสียงของข้อนั้น */
  const EWORD = {}; Object.values(EWD).forEach(w => { EWORD[String(w.w).toLowerCase()] = w.au; });
  Q.writeItems = function (L) {
    if (!L || (L.kind === 'ew' && L.ew === 'write')) return [];
    const T = (L.teach || []).filter(x => x && x.face), k = L.kind, out = [], seen = new Set();
    const add = (t, face, au, key) => {
      t = String(t).trim(); key = key || t.toLowerCase(); if (!t || seen.has(key)) return; seen.add(key);
      out.push({ id: t, t, face: face.sen && face.img ? { img: face.img } : face, au, set: L.set, keep: true });   // การ์ดข้างกระดานของประโยคโชว์แค่ภาพ (ข้อความยาวถูกตัด)
    };
    const byName = (n) => Object.keys(CLR).find(c => CLR[c].th === n);
    T.forEach(x => {
      const f = x.face, g = f.g == null ? '' : String(f.g);
      if (k === 'mix') { const c = Object.keys(CLR).find(n => CLR[n].pic === f.mix[2]); if (c) add(CLR[c].th, f, x.say); }
      else if (k === 'sum') { const m = g.split('='); add(m[1], { g: m[0].trim() + ' = ?' }, x.say, g); }
      else if (k === 'col') add(f.res, { col: f.col, q: 1 }, x.say, f.col.join(' '));
      else if (k === 'vow') add(g.replace('-', 'ก'), f, x.say);
      else if (k === 'let') add(g.replace(/ /g, ''), f, x.say);
      else if (k === 'clr') add(g.replace(/^สี/, ''), f, x.say);
      else if (k === 'ew' && L.ew === 'sort') g.split(' ').forEach(n => { const c = byName(n); if (c) add(n, { g: n, img: CLR[c].pic }, [cAu(c)]); });
      else if (k === 'sen' || k === 'story' || k === 'es' || (k === 'ew' && L.ew === 'sent')) {
        let first = true;   // คำที่ไม่มีเสียงของตัวเอง (อังกฤษ): คำใหม่คำแรกของประโยคเปิดเสียงทั้งประโยค
        g.replace(/[.?!,]/g, '').trim().split(/\s+/).forEach(w => {
          if (!w || seen.has(w.toLowerCase())) return;
          const ea = EWORD[w.toLowerCase()], au = /[\u0E00-\u0E7F]/.test(w) ? [rv('w_' + w)] : ea ? [ev(ea)] : first ? x.say : [];
          first = false; add(w, f.img ? { img: f.img } : f, au);
        });
      }
      else if (g) add(g, f, x.say);
    });
    return out;
  };
  /* บทเรียนที่ L (0, 1, 2 ...) ของวิชา+ชั้น */
  Q.lesson = function (subj, L) {
    const u = FLAT[subj][Math.max(0, Math.min(FLAT[subj].length - 1, L))], nOpt = u.o;
    if (u.k === 'sum') {
      const sym = u.op === '+' ? '+' : '−', ex = sums(u.op, u.max, 3), more = sums(u.op, u.max, 3);
      const say = ([a, b]) => [N.say.n[a], 120, u.op === '+' ? N.say.plus : N.say.minus, 120, N.say.n[b], 180, N.say.eq, 120, N.say.n[u.op === '+' ? a + b : a - b]];
      return { set: 'num', kind: 'sum', t: u.t, s: u.s, intro: [u.op === '+' ? N.say.add_intro : N.say.sub_intro],
        teach: ex.map(e => ({ face: { g: `${e[0]} ${sym} ${e[1]} = ${u.op === '+' ? e[0] + e[1] : e[0] - e[1]}` }, say: say(e) })),
        guided: ex.map(e => R.sum(e[0], u.op, e[1], nOpt)), solo: more.map(e => R.sum(e[0], u.op, e[1], nOpt)) };
    }
    if (u.k === 'mix') {   // ผสมสี: ครูผสมให้ดู 3 คู่ › ฝึกด้วยกัน › ทำเอง (4 คู่สลับกัน)
      const M = Q.COL.mix;
      return { set: 'eng', kind: 'mix', t: u.t, s: u.s, intro: [rv('k_mix_learn')],
        teach: M.slice(0, 3).map(m => ({ face: { mix: [CLR[m[0]].pic, CLR[m[1]].pic, CLR[m[2]].pic] }, say: [rv(m[3])] })),
        guided: shuffle(M).slice(0, 3).map(m => R.colMix(m, nOpt)), solo: shuffle(M).slice(0, 3).map(m => R.colMix(m, nOpt)) };
    }
    /* 10 ธ.ค. 69 ครูขอ "ทุกบทเลือกเกมย่อยได้": บทแผงงานมีคำถามจากของชุดเดียวกัน › เลือกฝึกตอบ ฟองสบู่ จับคู่ ได้เหมือนบทอื่น */
    function ewQs(ew, items) {
      const ids = items.map(x => x.id), three = (a) => shuffle(a).slice(0, 3);
      if (ew === 'paint' || ew === 'sort') { const cs = [...new Set([].concat(...items.map(x => x.bins || [x.color])))], pool = Object.keys(CLR);
        return { guided: three(cs).map(c => R.colHear(c, pool, nOpt)), solo: three(cs).map(c => R.colPic(c, pool, nOpt)) }; }
      if (ew === 'sent') return { guided: three(ids).map(id => R.e2Sen(id, ids, nOpt, true)), solo: three(ids).map(id => R.e2Sen(id, ids, nOpt, false)) };
      return { guided: three(ids).map(id => R.e2Pic(id, ids, nOpt)), solo: three(ids).map(id => R.e2Read(id, ids, nOpt)) };
    }
    if (u.k === 'ew' && (u.ew === 'paint' || u.ew === 'sort')) {   // ระบายสี / จัดของตามสี (แผงงาน)
      const items = u.ew === 'paint' ? u.its.map(o => ({ id: o, t: CLR[OBJC[o]].th, img: o, color: OBJC[o], au: cAu(OBJC[o]), pots: shuffle([OBJC[o]].concat(pickN(Object.keys(CLR).filter(x => x !== OBJC[o] && x !== 'white' && x !== 'black'), 2))) }))
        : u.its.map(cs => ({ id: cs.join('_'), t: cs.map(c => CLR[c].th).join(' '), img: CLR[cs[0]].pic, au: null, bins: cs, objs: shuffle([].concat(...cs.map(c => pickN(objsOf(c), cs.length > 2 ? 2 : 3)))) }));
      return { set: 'eng', kind: 'ew', ew: u.ew, t: u.t, s: u.s, items, intro: [rv(u.ew === 'paint' ? 'k_paint' : 'k_sort')],
        teach: items.map(x => ({ face: { g: x.t, img: x.img, names: u.ew === 'sort' ? 1 : 0 }, say: x.au ? [x.au] : [] })), ...ewQs(u.ew, items) };
    }
    if (u.k === 'ew') {   // แผงงานลากวาง/เขียน: ข้อมูลของแต่ละข้อ (คำ/ประโยค ภาพ เสียง) เก็บใน items
      const items = u.its.map(id => u.ew === 'sent' ? { id, t: ESN[id].t, img: ESN[id].pic, au: ev(id) } : { id, t: EWD[id].w, img: EWD[id].pic, au: ev(id) });
      return { set: 'eng', kind: 'ew', ew: u.ew, t: u.t, s: u.s, items, intro: [rv({ spell: 'e2_spell', write: 'e2_write', sent: 'e2_sent' }[u.ew])].concat(u.ew === 'sent' ? [300, rv('e2_cap')] : []),
        teach: items.map(x => ({ face: u.ew === 'sent' ? { img: x.img, g: x.t, sen: 1 } : { g: x.t, img: x.img }, say: [x.au] })), ...ewQs(u.ew, items) };
    }
    if (u.k === 'col') {
      const ex = cols(u.op, u.carry, 3), more = cols(u.op, u.carry, 3), pl = u.op === '+' ? N.say.plus : N.say.minus;
      const say = ([a, b]) => [N.say.n[a], 120, pl, 120, N.say.n[b], 300].concat(u.carry ? [rv(u.op === '+' ? 'm_carry' : 'm_borrow'), 300] : []).concat([N.say.eq, 120, N.say.n[u.op === '+' ? a + b : a - b]]);
      return { set: 'num', kind: 'col', t: u.t, s: u.s, intro: [rv(u.op === '+' ? 'm_add_learn' : 'm_sub_learn')],
        teach: ex.map(e => ({ face: { col: [e[0], u.op, e[1]], res: u.op === '+' ? e[0] + e[1] : e[0] - e[1], show: 1 }, say: say(e) })),
        guided: ex.map(e => R.col(e[0], u.op, e[1], nOpt)), solo: more.map(e => R.col(e[0], u.op, e[1], nOpt)) };
    }
    /* อ่านเรื่อง: เปิดนิทานอ่านทั้งเรื่องก่อน (A.play) แล้วอ่านทีละหน้าหาภาพ พร้อมครู 3 หน้า อ่านเอง 3 หน้า */
    if (u.k === 'story') {
      const st = RD.stories.find(x => x.id === u.id), pg = st.pages.map((_, i) => st.id + '_' + (i + 1)), gq = pg.slice(0, 3), sq = shuffle(pg).slice(0, 3);
      return { set: 'read', kind: 'story', story: st.id, t: u.t, s: u.s, intro: [RD.say.p_sen_learn], teach: gq.map(id => KIND.sen.teach(id)),
        guided: gq.map(id => R.senPic(id, pg, nOpt, true)), solo: sq.map(id => R.senPic(id, pg, nOpt, false)) };
    }
    const K = KIND[u.k], its = u.its;
    return { set: K.set, kind: u.k, t: u.t, s: u.s, intro: K.intro(u), teach: its.map(id => K.teach(id)),
      guided: its.map((id, i) => K.guided(id, u, nOpt, i)), solo: shuffle(its).map((id, i) => K.solo(id, u, nOpt, i)) };
  };
  Q.count = (subj) => FLAT[subj].length;
  Q.label = (subj, L) => { const u = FLAT[subj][L] || {}; return { t: u.t || '', s: u.s || '', ti: u.ti }; };
  Q.topics = (subj) => TOP[subj].map((tp, i) => ({ i, name: tp.n, start: tp.start, count: tp.count }));
  Q.topicOf = (subj, L) => (FLAT[subj][L] || FLAT[subj][0]).ti;
  /* นิทานท้ายบทของชั้นนี้ (อ.2 แม่ ก กา · อ.3 มีตัวสะกด) */
  Q.stories = () => RD.stories || [];
  /* รายการเสียงและภาพที่บทเรียนนี้ต้องใช้ (โหลดไว้ก่อน เด็กจะได้ไม่ต้องรอ) */
  Q.assets = function (L) {
    const au = new Set(), im = new Set(), add = (x) => typeof x === 'string' && au.add(x);
    L.intro.forEach(add);
    const mx = (s, f) => { if (f && f.mix) f.mix.forEach(x => im.add(s + '/' + x)); };
    L.teach.forEach(t => { t.say.forEach(add); mx(L.set, t.face); if (t.face.img) im.add(L.set + '/' + t.face.img); if (t.face.cnt) im.add(L.set + '/' + t.face.cnt.obj); });
    L.guided.concat(L.solo).forEach(q => { [].concat(q.ask, q.okSay, q.hint).forEach(add); q.opts.forEach(o => o.img && im.add(q.set + '/' + o.img)); if (q.stim && q.stim.obj) im.add(q.set + '/' + q.stim.obj); if (q.stim && q.stim.img) im.add(q.set + '/' + q.stim.img); if (q.stim && q.stim.pic) im.add(q.set + '/' + q.stim.pic); mx(q.set, q.stim); mx(q.set, q.bigFace); const b = q.bigFace; if (b && b.img) im.add(q.set + '/' + b.img); if (b && b.cnt) im.add(q.set + '/' + b.cnt.obj); });
    return { audio: [...au], img: [...im] };
  };
  /* 10 ธ.ค. 69 ครูแจ้ง "เรื่องสีมีกรอบสีด้วย เด็กจะงง": บทที่ตัวเลือกเป็นสี › ช่องคำตอบ พาหนะ และป้ายใช้สีกลางสีเดียว (neutral) */
  const lesson0 = Q.lesson, CPIC = new Set(Object.keys(CLR).map(c => CLR[c].pic));
  Q.lesson = function (subj, L) { const les = lesson0(subj, L);
    les.neutral = les.guided.concat(les.solo).some(q => q.opts.some(o => CPIC.has(o.img))) || (les.items || []).some(x => x.color || x.bins) || /สี/.test(les.t || '');
    return les; };
  return Q;
})();

/* ---- 65-rail.js ---- */
/* ===== สถานีรถไฟ: ราง อุโมงค์ ชานชาลา ธงราว ลูกโป่ง รถไฟของเล่นที่ขนป้ายคำตอบเข้ามา และสัตว์เลี้ยง
   รถไฟ ราง สิ่งก่อสร้าง = ฉาก ประกอบจากรูปทรงด้วยโค้ด · หมา แมว และสัตว์อื่น = ภาพที่เจนไว้แล้ว (ชุด gp) แปะเป็นป้ายหันหากล้อง ไม่วาดตัวละครด้วยโค้ด ===== */
const Rail = (() => {
  const R = {}; const ZT = -1, TY = 0.2, WCOL = ['#ff4d5e', '#ffc21a', '#2f9bff'];
  R.ZT = ZT; R.TOP = TY + 0.82;
  let scene = null, train = null, loco = null, wag = [], wheels = [], puffs = [], puffT = 0, off = -40, last = -40, mv = null, wx = [-3.5, 0, 3.5];
  let mode = 'rail', pods = [], runes = [];   // rail = รถไฟ (ภาษาไทย) · sky = บอลลูน (คณิต) · magic = แท่นคริสตัลเวทมนตร์ (อังกฤษ)
  /* 10 ธ.ค. 69 รอบ 2 ครูสั่ง: แต่ละด่านต้องต่างกัน ไม่ใช่มีแต่รถไฟ › พาหนะส่งคำตอบ 7 แบบ หมุนเวียนตามบทเรียน
     แนวนอน (วิ่งเข้าจากซ้าย): rail รถไฟ · boat เรือในคลอง · car รถของเล่นบนถนน
     ลงจากฟ้า: sky บอลลูน · cloud ก้อนเมฆ · ufo จานบิน · ผุดจากพื้น: magic แท่นคริสตัล */
  const FAR = { rail: -40, boat: -30, car: -30, sky: 16, cloud: 16, ufo: 16, magic: -4.5 };
  const HZ = { rail: 1, boat: 1, car: 1 }, CARDY = { rail: 2.5, sky: 2.3, magic: 2.5, boat: 2.55, car: 2.65, cloud: 2.55, ufo: 2.95 };
  const TOPY = { rail: 1.02, sky: 1.6, magic: 1.36, boat: 0.8, car: 1.24, cloud: 1.5, ufo: 1.72 };
  R.MODES = ['rail', 'boat', 'sky', 'car', 'cloud', 'magic', 'ufo'];
  /* โลกของแต่ละด่าน (ท้องฟ้า พื้น ต้นไม้ต่างกัน): ทุ่งหญ้าฟ้าใส · ทะเลสาบป่าสน · เนินซากุระ · หุบเขาใบไม้แดง · ทุ่งดอกไม้ยามเย็น · ลานศิลายามพลบ */
  R.WORLD = { rail: 'CS', boat: 'IT', sky: 'MATH', car: 'DT', cloud: 'GEN', magic: 'RAID', ufo: 'RAID' };
  let root = null;
  let sigR = null, sigG = null, driver = null, pets = {}, strollers = [], balloons = [], actx = null;
  const tex = {};
  const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.05 }, o || {}));
  function mesh(geo, c, x, y, z, parent, o) { const m = new THREE.Mesh(geo, M(c, o)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (r1, r2, h, s) => new THREE.CylinderGeometry(r1, r2, h, s || 20);
  function wheel(parent, x, z, r) {
    const g = new THREE.Group(); g.position.set(x, r, z);
    mesh(cyl(r, r, 0.16, 18), '#2b3350', 0, 0, 0, g).rotation.x = Math.PI / 2;
    mesh(cyl(r * 0.45, r * 0.45, 0.19, 10), '#ffd34f', 0, 0, 0, g).rotation.x = Math.PI / 2;
    mesh(box(r * 1.5, 0.07, 0.2), '#ffd34f', 0, 0, 0, g);
    parent.add(g); wheels.push({ g, r });
  }
  function sprite(name, s) {
    const t = tex[name] || (tex[name] = new THREE.TextureLoader().load('assets/pet/' + name + '.webp')); t.encoding = THREE.sRGBEncoding;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.35 })); sp.center.set(0.5, 0.04); sp.scale.set(s, s, 1); sp.userData.name = name;
    return sp;
  }
  function setSprite(sp, name) { const t = tex[name] || (tex[name] = new THREE.TextureLoader().load('assets/pet/' + name + '.webp')); t.encoding = THREE.sRGBEncoding; sp.material.map = t; sp.material.needsUpdate = true; }

  /* 10 ธ.ค. 69 ครูแจ้ง "เรื่องสีมีกรอบสีด้วย เด็กจะงง": บทที่คำตอบเป็นสี ทุกช่องใช้สีกลางเดียวกัน (ตู้ เรือ รถ บอลลูน อัญมณี จานบิน) */
  let NEU = false; const neu = (a) => NEU ? JSON.parse(JSON.stringify(a).replace(/#[0-9a-f]{6}/gi, (m, i, str) => '#f1f3f8')) : a;
  R.build = function (real, md, def, neutral) {
    if (neutral != null && !!neutral !== NEU) { NEU = !!neutral; md = md || (scene === real ? mode : def); mode = ''; }
    md = md || (scene === real ? mode : def) || 'rail'; if (!FAR[md]) md = 'rail';
    if (scene === real && mode === md && root) return;
    if (root) { root.parent && root.parent.remove(root); root.traverse(o => { if (o.isMesh || o.isSprite || o.isInstancedMesh) { o.geometry && o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : [m]).forEach(x => x && x !== undefined && x.dispose && x.dispose()); } }); }
    skyPads = []; sigR = sigG = null; train = loco = driver = null;
    scene = real; root = new THREE.Group(); real.add(root); const sc = root;
    mode = md; wag = []; wheels = []; puffs = []; strollers = []; balloons = []; pets = {}; pods = []; runes = []; mv = null; off = last = FAR[mode];
    R.mode = mode;
    const th = real.userData.theme || {}, grass = (th.grass && th.grass[0]) || '#69c04a';
    const st = new THREE.Group(); sc.add(st);
    const B = { rail: buildRail, sky: buildSky, magic: buildMagic, boat: buildBoat, car: buildCar, cloud: buildCloud, ufo: buildUfo }[mode];
    B(sc, st, grass); if (mode !== 'rail') layout(3);
    // สัตว์เลี้ยง: หมาตามฮีโร่ แมวนั่งข้างเพื่อน
    // 9 ธ.ค. 69 ผู้ใช้สั่ง: เอาหมาแมวที่เป็นภาพ 2D ออก (ฟังก์ชัน petTo/petRide/petsJump ไม่มีสัตว์ก็ไม่ทำอะไร)
    [].forEach(([n, s], i) => {
      const sp = sprite(n, s), sh = new THREE.Mesh(new THREE.CircleGeometry(0.36, 16), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.16, depthWrite: false })); sh.rotation.x = -Math.PI / 2;
      sc.add(sp); sc.add(sh); pets[n] = { sp, sh, x: i ? 3 : -3, z: 3, tx: i ? 3 : -3, tz: 3, hop: 0, ride: -1, dx: 0 };
    });
    // สัตว์เดินเล่นหลังสถานี และนกบินผ่าน
    [['duck', 0.8, 0], ['duck', 0.6, 0.5], ['rabbit', 0.8, 3.1]].forEach(([n, s, ph]) => { const sp = sprite(n, s); sc.add(sp); strollers.push({ sp, ph, fly: false }); });
    const bird = sprite('bird', 0.9); sc.add(bird); strollers.push({ sp: bird, ph: 0, fly: true });
  };
  function buildRail(sc, st, grass) {
    // ราง
    mesh(box(30, 0.1, 1.8), '#d6c29a', 0, 0.05, ZT, st);
    const sl = new THREE.InstancedMesh(box(0.24, 0.08, 1.5), M('#8a5a3a'), 46), mx = new THREE.Matrix4();
    for (let i = 0; i < 46; i++) { mx.makeTranslation(-14 + i * 0.62, 0.13, ZT); sl.setMatrixAt(i, mx); } sl.receiveShadow = true; st.add(sl);
    [-0.5, 0.5].forEach(dz => mesh(box(30, 0.08, 0.09), '#8792a6', 0, 0.2, ZT + dz, st, { metalness: 0.5, roughness: 0.35 }));
    // อุโมงค์สองฝั่ง: รถไฟโผล่จากซ้าย วิ่งหายเข้าขวา
    [-1, 1].forEach(s => {
      const hill = mesh(new THREE.SphereGeometry(1, 28, 14), grass, s * 23.8, -0.3, ZT - 0.4, st, { roughness: 1, flatShading: true }); hill.scale.set(14, 5.2, 5.6); hill.castShadow = false;
      mesh(box(1.5, 3.4, 4.6), '#c9b79c', s * 10.5, 1.7, ZT, st, { roughness: 0.9 });
      const hole = new THREE.Mesh(new THREE.CircleGeometry(1.15, 28), new THREE.MeshBasicMaterial({ color: '#1b2036' })); hole.position.set(s * 9.74, 1.45, ZT); hole.rotation.y = -s * Math.PI / 2; st.add(hole);
      const low = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.45), new THREE.MeshBasicMaterial({ color: '#1b2036' })); low.position.set(s * 9.74, 0.73, ZT); low.rotation.y = -s * Math.PI / 2; st.add(low);
      const arch = mesh(new THREE.TorusGeometry(1.25, 0.2, 10, 24, Math.PI), s < 0 ? '#ff7aa8' : '#38b6ff', s * 9.7, 1.45, ZT, st); arch.rotation.y = Math.PI / 2;
      [-1.25, 1.25].forEach(dz => mesh(box(0.4, 1.45, 0.4), s < 0 ? '#ff7aa8' : '#38b6ff', s * 9.7, 0.73, ZT + dz, st));
    });
    // ชานชาลาและหลังคาสถานี
    mesh(box(9, 0.24, 1.5), '#f6e7c8', 0, 0.12, -3.4, st);
    [-3.7, 3.7].forEach(x => mesh(cyl(0.09, 0.09, 2.7), '#ffffff', x, 1.5, -3.4, st));
    mesh(box(9.8, 0.18, 2.2), '#ff6b6b', 0, 2.95, -3.4, st).rotation.x = 0.13;
    mesh(box(9.8, 0.1, 0.16), '#ffffff', 0, 2.83, -2.32, st);
    // ธงราว
    const FC = ['#ff7aa8', '#ffc21a', '#38b6ff', '#6ddc7a', '#b58cff'];
    [-8, 8].forEach(x => mesh(cyl(0.07, 0.07, 4.6), '#ffffff', x, 2.3, -4.3, st));
    for (let i = 0; i < 17; i++) { const k = i / 16, x = -8 + 16 * k, y = 4.45 - Math.sin(k * Math.PI) * 0.75; const f = mesh(new THREE.ConeGeometry(0.24, 0.46, 3), FC[i % 5], x, y, -4.3, st); f.rotation.x = Math.PI; f.castShadow = false; }
    // ลูกโป่ง
    [[-5.6, '#ff7aa8'], [-5.1, '#ffc21a'], [5.3, '#38b6ff'], [5.8, '#6ddc7a']].forEach((b, i) => {
      const g = new THREE.Group(); g.position.set(b[0], 0, -3.5); mesh(cyl(0.012, 0.012, 2.6, 5), '#ffffff', 0, 1.3, 0, g).castShadow = false;
      const bl = mesh(new THREE.SphereGeometry(0.4, 18, 14), b[1], 0, 2.9, 0, g, { roughness: 0.25 }); bl.scale.y = 1.18; st.add(g); balloons.push({ g, ph: i * 1.7 });
    });
    // เสาสัญญาณ
    mesh(cyl(0.06, 0.06, 2.3), '#5b6784', -8.2, 1.15, 0.6, st); mesh(box(0.36, 0.8, 0.22), '#2b3350', -8.2, 2.5, 0.6, st);
    sigR = mesh(new THREE.SphereGeometry(0.12, 12, 10), '#ff4d5e', -8.2, 2.68, 0.72, st, { emissive: '#ff2030', emissiveIntensity: 1 });
    sigG = mesh(new THREE.SphereGeometry(0.12, 12, 10), '#3fe07a', -8.2, 2.34, 0.72, st, { emissive: '#00ff60', emissiveIntensity: 0 });
    // รถไฟ
    train = new THREE.Group(); train.position.set(off, TY, ZT); sc.add(train);
    loco = new THREE.Group(); train.add(loco);
    mesh(box(2.6, 0.3, 1.2), '#2b3350', 0, 0.55, 0, loco);
    mesh(cyl(0.55, 0.55, 1.5, 24), '#ff4d5e', 0.4, 1.22, 0, loco).rotation.z = Math.PI / 2;
    mesh(cyl(0.6, 0.6, 0.12, 24), '#ffd34f', 1.2, 1.22, 0, loco).rotation.z = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.16, 12, 10), '#fff6c8', 1.3, 1.22, 0, loco, { emissive: '#fff0a0', emissiveIntensity: 0.8 });
    mesh(cyl(0.2, 0.14, 0.55), '#2b3350', 0.85, 1.98, 0, loco); mesh(cyl(0.28, 0.2, 0.14), '#ffd34f', 0.85, 2.3, 0, loco);
    mesh(new THREE.SphereGeometry(0.22, 14, 10), '#ffd34f', 0.22, 1.78, 0, loco);
    mesh(box(1.0, 1.35, 1.25), '#38b6ff', -0.8, 1.37, 0, loco); mesh(box(1.3, 0.14, 1.5), '#ffd34f', -0.8, 2.12, 0, loco);
    mesh(box(0.66, 0.6, 0.03), '#eaf7ff', -0.8, 1.6, 0.635, loco).castShadow = false;
    mesh(box(0.45, 0.36, 1.1), '#ffd34f', 1.5, 0.5, 0, loco).rotation.z = -0.5;
    [-0.8, 0.8].forEach(x => [-0.5, 0.5].forEach(z => wheel(loco, x, z, 0.38)));
    driver = sprite('pig', 0.62); driver.position.set(-0.8, 1.3, 0.68); loco.add(driver);
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); train.add(g); wag.push(g);
      mesh(box(2.3, 0.14, 0.9), '#2b3350', 0, 0.42, 0, g); mesh(box(2.7, 0.33, 1.25), neu(WCOL)[i], 0, 0.64, 0, g);
      [-0.6, 0.6].forEach(z => mesh(box(2.7, 0.22, 0.08), '#ffffff', 0, 0.9, z, g)); mesh(box(0.9, 0.1, 0.12), '#2b3350', 1.6, 0.5, 0, g);
      [-0.85, 0.85].forEach(x => [-0.5, 0.5].forEach(z => wheel(g, x, z, 0.3)));
    }
    for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); p.visible = false; sc.add(p); puffs.push({ m: p, life: 9 }); }
    layout(3);
  }
  /* บอลลูนลมร้อน 3 ลูก ลอยลงมาส่งป้ายตัวเลข แล้วลอยขึ้นฟ้าไป (คณิต: นับ ลอย เบา) */
  function buildSky(sc, st) {   // (ก้อนเมฆด้านหลังสร้างเองในฟังก์ชันนี้)
    const COL = neu([['#ff7aa8', '#fff1f6'], ['#ffc21a', '#fff8dc'], ['#38b6ff', '#e8f7ff']]);
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); sc.add(g); pods.push(g);
      const env = new THREE.Group(); env.position.y = 4.35; g.add(env);
      for (let k = 0; k < 8; k++) { const seg = new THREE.Mesh(new THREE.SphereGeometry(1.32, 8, 16, k * Math.PI / 4, Math.PI / 4), M(COL[i][k % 2], { roughness: 0.45 })); seg.castShadow = true; env.add(seg); }
      env.scale.set(1, 1.12, 1);
      mesh(cyl(0.6, 0.32, 0.55, 18), COL[i][0], 0, 2.98, 0, g);
      mesh(cyl(0.48, 0.42, 0.5, 14), '#b9804f', 0, 1.62, 0, g, { roughness: 0.9 });
      mesh(new THREE.TorusGeometry(0.47, 0.06, 8, 20), '#8a5a3a', 0, 1.87, 0, g).rotation.x = Math.PI / 2;
      [[-0.36, -0.3], [0.36, -0.3], [-0.36, 0.3], [0.36, 0.3]].forEach(([x, z]) => mesh(cyl(0.015, 0.015, 1.15, 4), '#5b4a3a', x, 2.35, z, g).castShadow = false);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffb347' })); fl.position.y = 2.62; g.add(fl); g.userData.fl = fl;
    }
    // ก้อนเมฆลอยช้า ๆ ด้านหลัง และแท่นปล่อยบอลลูน
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Group(); c.position.set(-12 + i * 4.8, 6.5 + (i % 3) * 1.1, -8 - (i % 2) * 3); sc.add(c);
      [[0, 0, 1], [0.9, -0.15, 0.75], [-0.9, -0.2, 0.7], [0.3, 0.45, 0.7]].forEach(([x, y, r]) => { const m = mesh(new THREE.SphereGeometry(r, 14, 10), '#ffffff', x, y, 0, c, { roughness: 1 }); m.castShadow = false; });
      balloons.push({ g: c, ph: i * 1.3, cloud: 1 });
    }
    skyPads = [-3.5, 0, 3.5].map((x, i) => { const pad = mesh(cyl(0.9, 1, 0.16, 28), ['#ffb3bb', '#ffe28a', '#a9d6ff'][i], x, 0.08, ZT, st); pad.castShadow = false; return pad; });   // สีตามสีคำตอบ ซ่อนแท่นที่ไม่มีการ์ด
  }
  /* แท่นคริสตัลเวทมนตร์ 3 แท่น ผุดขึ้นจากพื้นพร้อมวงอักษรเรืองแสง แล้วลอยขึ้นฟ้า (อังกฤษ: คำศัพท์ = คาถา) */
  function buildMagic(sc, st) {
    const COL = neu(['#ff4d5e', '#ffc21a', '#2f9bff']);
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); sc.add(g); pods.push(g);
      mesh(cyl(0.95, 1.1, 0.3, 6), '#f4f0ff', 0, 0.15, 0, g, { roughness: 0.4 });
      mesh(cyl(0.62, 0.78, 0.85, 6), '#d9d0ff', 0, 0.72, 0, g, { roughness: 0.35 });
      mesh(cyl(0.9, 0.7, 0.2, 6), '#f4f0ff', 0, 1.24, 0, g, { roughness: 0.4 });
      const gem = mesh(new THREE.OctahedronGeometry(0.26, 0), COL[i], 0, 0.72, 0.68, g, { emissive: COL[i], emissiveIntensity: 0.9, roughness: 0.2 }); gem.scale.set(1, 1.4, 0.5);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.0, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(COL[i]).multiplyScalar(1.6), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      halo.rotation.x = -Math.PI / 2; halo.position.y = 1.36; g.add(halo); g.userData.halo = halo;
    }
    // วงเวทบนพื้นและคริสตัลลอยรอบลาน
    const circ = new THREE.Mesh(new THREE.RingGeometry(6.2, 6.45, 96), new THREE.MeshBasicMaterial({ color: '#b58cff', transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })); circ.rotation.x = -Math.PI / 2; circ.position.set(0, 0.04, ZT); st.add(circ); runes.push(circ);
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (0.05 + i / 7 * 0.9), cr = mesh(new THREE.OctahedronGeometry(0.32, 0), ['#b58cff', '#38b6ff', '#ff7aa8', '#6ddc7a'][i % 4], Math.cos(a) * 8.5, 2.4, ZT - Math.sin(a) * 4.2, st, { emissive: '#8f6dff', emissiveIntensity: 0.6, roughness: 0.2 });
      cr.scale.y = 1.6; balloons.push({ g: cr, ph: i * 0.9, gem: 1 });
    }
  }
  /* ---------- เรือในคลอง: เรือ 3 สีแล่นเข้ามาจากซ้าย โยกตามคลื่น ---------- */
  function water(st, col) {
    const wt = mesh(box(34, 0.06, 2.7), col, 0, 0.03, ZT, st, { roughness: 0.15, metalness: 0.1, emissive: col, emissiveIntensity: 0.12 }); wt.castShadow = false;
    [-1, 1].forEach(s => { const b = mesh(box(34, 0.14, 0.32), '#f3e2b5', 0, 0.07, ZT + s * 1.5, st, { roughness: 0.9 }); b.castShadow = false; });
    for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.26, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.set(-12 + i * 3.1, 0.07, ZT + ((i % 3) - 1) * 0.7); st.add(r); runes.push(r); }
  }
  function buildBoat(sc, st) {
    water(st, '#4cc3ff');
    // ใบบัวและดอกบัวลอยน้ำ ประภาคารเล็กปลายคลอง
    [[-7.5, 0.5], [-6.6, -0.6], [6.8, 0.55], [7.7, -0.5], [-9.6, 0.1], [9.4, 0.2]].forEach(([x, z], i) => { const p = mesh(cyl(0.38, 0.38, 0.04, 18), '#58b84a', x, 0.08, ZT + z, st); p.castShadow = false; if (i % 2 === 0) mesh(new THREE.SphereGeometry(0.13, 10, 8), '#ff8fc0', x + 0.1, 0.17, ZT + z, st); });
    const lh = new THREE.Group(); lh.position.set(-10.8, 0, -3.6); st.add(lh);
    for (let k = 0; k < 4; k++) mesh(cyl(0.52 - k * 0.07, 0.58 - k * 0.07, 0.7, 18), k % 2 ? '#ffffff' : '#ff5a5a', 0, 0.35 + k * 0.7, 0, lh);
    const lamp = mesh(new THREE.SphereGeometry(0.3, 14, 10), '#fff6c8', 0, 3.1, 0, lh, { emissive: '#ffe680', emissiveIntensity: 1.2 }); mesh(new THREE.ConeGeometry(0.42, 0.4, 16), '#ff5a5a', 0, 3.55, 0, lh); balloons.push({ g: lamp, ph: 0, lamp: 1 });
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); sc.add(g); pods.push(g);
      const hull = mesh(cyl(1.0, 0.72, 0.55, 24), neu(WCOL)[i], 0, 0.42, 0, g, { roughness: 0.4 }); hull.scale.set(1.35, 1, 0.72);
      const rim = mesh(new THREE.TorusGeometry(1.0, 0.08, 8, 32), '#ffffff', 0, 0.7, 0, g); rim.rotation.x = Math.PI / 2; rim.scale.set(1.35, 0.72, 1);
      mesh(cyl(0.92, 0.92, 0.06, 24), '#f6e7c8', 0, 0.66, 0, g).scale.set(1.3, 1, 0.66);
      mesh(cyl(0.035, 0.035, 1.5, 6), '#8a5a3a', -0.95, 1.4, -0.1, g);
      const sail = mesh(new THREE.ConeGeometry(0.5, 1.15, 3), '#ffffff', -0.72, 1.5, -0.1, g); sail.scale.z = 0.12; sail.rotation.y = Math.PI / 2;
      mesh(new THREE.BoxGeometry(0.3, 0.18, 0.02), ['#ffd23f', '#ff5a5a', '#ffd23f'][i], -0.8, 2.12, -0.1, g);
      g.userData.boat = 1;
    }
  }
  /* ---------- ถนนรถของเล่น: รถ 3 สีวิ่งเข้ามาจอดหน้าไฟเขียว ---------- */
  function buildCar(sc, st) {
    mesh(box(34, 0.06, 2.6), '#5b6274', 0, 0.03, ZT, st, { roughness: 0.85 }).castShadow = false;
    const dl = new THREE.InstancedMesh(box(0.8, 0.02, 0.12), M('#ffffff'), 20), mx = new THREE.Matrix4();
    for (let i = 0; i < 20; i++) { mx.makeTranslation(-15.2 + i * 1.6, 0.07, ZT); dl.setMatrixAt(i, mx); } st.add(dl);
    [-1, 1].forEach(s => { for (let i = 0; i < 17; i++) mesh(box(1, 0.16, 0.26), i % 2 ? '#ffffff' : '#ff5a5a', -16 + i * 2, 0.08, ZT + s * 1.42, st).castShadow = false; });
    // ไฟจราจร กรวยส้ม ป้ายจอด
    mesh(cyl(0.07, 0.07, 2.6), '#5b6784', -8.2, 1.3, 0.6, st); mesh(box(0.42, 1.0, 0.28), '#2b3350', -8.2, 2.75, 0.6, st);
    sigR = mesh(new THREE.SphereGeometry(0.13, 12, 10), '#ff4d5e', -8.2, 3.0, 0.76, st, { emissive: '#ff2030', emissiveIntensity: 1 });
    sigG = mesh(new THREE.SphereGeometry(0.13, 12, 10), '#3fe07a', -8.2, 2.5, 0.76, st, { emissive: '#00ff60', emissiveIntensity: 0 });
    [[-6.2, 0.9], [-5.4, 0.9], [6.0, 0.9], [6.8, 0.9]].forEach(([x, z]) => { mesh(new THREE.ConeGeometry(0.22, 0.55, 14), '#ff8a3d', x, 0.3, z, st); mesh(cyl(0.2, 0.2, 0.06, 14), '#ffffff', x, 0.28, z, st).scale.setScalar(0.8); });
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); sc.add(g); pods.push(g); g.userData.wh = [];
      mesh(box(2.4, 0.55, 1.25), neu(WCOL)[i], 0, 0.62, 0, g, { roughness: 0.35 });
      mesh(box(1.25, 0.52, 1.1), '#ffffff', -0.2, 1.12, 0, g, { roughness: 0.3 });
      [[-0.2, 0.56], [-0.2, -0.56]].forEach(([x, z]) => mesh(box(1.0, 0.34, 0.02), '#9fdcff', x, 1.14, z, g, { roughness: 0.1 }).castShadow = false);
      mesh(box(0.02, 0.34, 0.9), '#9fdcff', 0.43, 1.14, 0, g).castShadow = false;
      [-0.35, 0.35].forEach(z => mesh(new THREE.SphereGeometry(0.11, 10, 8), '#fff6c8', 1.2, 0.68, z, g, { emissive: '#fff0a0', emissiveIntensity: 0.9 }));
      [-0.75, 0.75].forEach(x => [-0.6, 0.6].forEach(z => { const w = new THREE.Group(); w.position.set(x, 0.32, z); g.add(w); mesh(cyl(0.3, 0.3, 0.2, 18), '#2b3350', 0, 0, 0, w).rotation.x = Math.PI / 2; mesh(box(0.3, 0.06, 0.22), '#ffd34f', 0, 0, 0, w); g.userData.wh.push(w); }));
    }
  }
  /* ---------- ก้อนเมฆปุยลอยลงมา หลังสายรุ้ง ---------- */
  function clouds(sc) {
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Group(); c.position.set(-12 + i * 4.8, 6.5 + (i % 3) * 1.1, -8 - (i % 2) * 3); sc.add(c);
      [[0, 0, 1], [0.9, -0.15, 0.75], [-0.9, -0.2, 0.7], [0.3, 0.45, 0.7]].forEach(([x, y, r]) => { const m = mesh(new THREE.SphereGeometry(r, 14, 10), '#ffffff', x, y, 0, c, { roughness: 1 }); m.castShadow = false; });
      balloons.push({ g: c, ph: i * 1.3, cloud: 1 });
    }
  }
  function buildCloud(sc, st) {
    clouds(sc);
    const RB = ['#ff5a5a', '#ff9a3d', '#ffd23f', '#4cc47a', '#5ec8ff', '#a77bff'];
    RB.forEach((c, k) => { const a = mesh(new THREE.TorusGeometry(8.4 - k * 0.34, 0.17, 8, 60, Math.PI), c, 0, 0, -9, st, { roughness: 0.6, emissive: c, emissiveIntensity: 0.25 }); a.castShadow = false; });
    const TINT = ['#fff0f6', '#fffbe6', '#eef8ff'];
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); sc.add(g); pods.push(g);
      [[0, 0.95, 0, 0.72], [0.8, 0.82, 0.1, 0.58], [-0.8, 0.82, 0.1, 0.58], [1.35, 0.72, 0.05, 0.42], [-1.35, 0.72, 0.05, 0.42], [0.35, 1.15, -0.15, 0.55], [-0.4, 1.12, -0.2, 0.5], [0, 0.8, 0.42, 0.5]].forEach(([x, y, z, r]) => { const m = mesh(new THREE.SphereGeometry(r, 16, 12), TINT[i], x, y, z, g, { roughness: 1 }); m.scale.y = 0.78; });
      const sh = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.12, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.set(-3.5 + i * 3.5, 0.03, ZT); st.add(sh); skyPads.push(sh);
    }
  }
  /* ---------- จานบินของเล่น ลงจอดบนแท่นวงแสง ---------- */
  function buildUfo(sc, st) {
    for (let i = 0; i < 14; i++) { const s = mesh(new THREE.OctahedronGeometry(0.16, 0), ['#ffe066', '#ffffff', '#9fdcff'][i % 3], -11 + i * 1.7, 4.6 + (i % 4) * 0.7, -6.5 - (i % 3), st, { emissive: '#fff6c8', emissiveIntensity: 0.9 }); s.castShadow = false; balloons.push({ g: s, ph: i * 0.7, star: 1 }); }
    clouds(sc);
    const COL = neu(['#ff8fc0', '#ffd23f', '#5ec8ff']);
    skyPads = [-3.5, 0, 3.5].map((x, i) => { const pad = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.05, 40), new THREE.MeshBasicMaterial({ color: COL[i], transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide })); pad.rotation.x = -Math.PI / 2; pad.position.set(x, 0.05, ZT); st.add(pad); runes.push(pad); return pad; });
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group(); sc.add(g); pods.push(g);
      const disc = mesh(new THREE.SphereGeometry(1.0, 28, 14), COL[i], 0, 1.25, 0, g, { roughness: 0.3, metalness: 0.25 }); disc.scale.set(1.6, 0.34, 1.35);
      mesh(new THREE.TorusGeometry(1.32, 0.07, 8, 40), '#ffffff', 0, 1.25, 0, g).scale.set(1.2, 1, 1); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.62, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#cff2ff', transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.1 })); dome.position.y = 1.4; g.add(dome);
      const lights = []; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; lights.push(mesh(new THREE.SphereGeometry(0.1, 8, 6), '#ffffff', Math.cos(a) * 1.42, 1.17, Math.sin(a) * 1.18, g, { emissive: '#fff6a0', emissiveIntensity: 1 })); }
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.05, 1.05, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff6c8', transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 0.55; g.add(beam);
      g.userData.lights = lights; g.userData.beam = beam;
    }
  }
  let skyPads = [];
  function layout(n) {
    wx = n === 2 ? [-1.75, 1.75, 99] : [-3.5, 0, 3.5];
    pods.forEach((g, i) => { g.userData.on = i < n; });
    skyPads.forEach((p, i) => { p.visible = i < n; if (i < n) p.position.x = wx[i]; });
    if (mode !== 'rail') return;
    wag.forEach((g, i) => { g.position.x = i < n ? wx[i] : 0; g.visible = i < n; });
    loco.position.x = (n === 2 ? 1.75 : 3.5) + 3.45;
  }
  const ANIMALS = ['pig', 'cow', 'rabbit', 'frog', 'duck'];
  function go(a, b, dur, ease) { if (mv) mv.res(); off = a; return new Promise(res => { mv = { a, b, t: 0, dur, ease, res }; }); }
  R.arrive = function (n, dur) { dur = dur || (mode === 'rail' ? 1.05 : 0.85);   // 10 ธ.ค. 69 เร็วขึ้น (ผลตรวจ UX: รอข้อละ 6–9 วิ)
    if (mode === 'boat' || mode === 'car') { layout(n); R.toot(); return go(FAR[mode], 0, dur * 1.15, t => 1 - Math.pow(1 - t, 3)); }
    if (mode === 'cloud' || mode === 'ufo') { layout(n); Sfx.play('dodge'); return go(16, 0, dur * 1.1, t => 1 - Math.pow(1 - t, 3)); }
    layout(n); if (mode === 'sky') { Sfx.play('dodge'); return go(16, 0, (dur || 1.7) * 1.1, t => 1 - Math.pow(1 - t, 3)); } if (mode === 'magic') { Sfx.play('right'); return go(-4.5, 0, dur || 1.4, t => 1 - Math.pow(1 - t, 3)); } setSprite(driver, ANIMALS[Math.floor(Math.random() * ANIMALS.length)]); R.toot(); return go(-26, 0, dur || 1.7, t => 1 - Math.pow(1 - t, 3)); };
  R.depart = function (dur) { dur = dur || 0.7; if (!HZ[mode]) return go(off, 16, (dur || 1.25) * 1.2, t => t * t); R.toot(); return go(off, 24, dur || 1.25, t => t * t); };
  R.pass = function () { if (mode !== 'rail') return Promise.resolve(); layout(3); setSprite(driver, ANIMALS[Math.floor(Math.random() * ANIMALS.length)]); R.toot(); return go(-26, 26, 7.5, t => t); };
  R.clear = function () { if (mv) { const m = mv; mv = null; m.res(); } off = last = FAR[mode]; Object.keys(pets).forEach(k => { pets[k].ride = -1; }); };
  R.busy = () => !!mv;
  R.stopped = () => !mv && Math.abs(off) < 0.01;
  R.wagonX = (i) => HZ[mode] ? off + wx[i] : wx[i];
  const lift = (i) => HZ[mode] ? 0 : off * (1 + 0.22 * i);
  /* ความสูงป้าย / พื้นบนพาหนะ (ให้สัตว์และฮีโร่ขึ้นไปนั่ง) ของช่อง i */
  R.cardY = (i) => CARDY[mode] + lift(i);
  R.top = (i) => TOPY[mode] + lift(i);
  R.petsJump = () => Object.keys(pets).forEach(k => { pets[k].hop = 1.1; });
  R.petTo = (name, x, z) => { const p = pets[name]; if (p) { p.tx = x; p.tz = z; } };
  R.petRide = (name, i, dx) => { const p = pets[name]; if (p) { p.ride = i; p.dx = dx || 0; } };
  R.toot = function () { if (!HZ[mode]) return;
    if (Sfx.muted()) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime;
      const FQ = mode === 'boat' ? [220, 330] : mode === 'car' ? [520, 620] : [660, 880], TP = mode === 'car' ? [[0, 0.14], [0.2, 0.14]] : [[0, 0.2], [0.28, 0.46]];
      TP.forEach(([d, len]) => FQ.forEach(f => {
        const o = actx.createOscillator(), g = actx.createGain(); o.type = mode === 'car' ? 'square' : 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + d); g.gain.linearRampToValueAtTime(0.06, t0 + d + 0.03); g.gain.setValueAtTime(0.06, t0 + d + len - 0.05); g.gain.linearRampToValueAtTime(0, t0 + d + len);
        o.connect(g); g.connect(actx.destination); o.start(t0 + d); o.stop(t0 + d + len + 0.02);
      }));
    } catch (e) { }
  };
  R.update = function (dt, raw, t) {
    if (!scene) return;
    if (mv) { mv.t += raw; const k = Math.min(1, mv.t / mv.dur); off = mv.a + (mv.b - mv.a) * mv.ease(k); if (k >= 1) { const m = mv; mv = null; m.res(); } }
    const dx = off - last; last = off; const v = raw > 0 ? dx / raw : 0;
    if (sigR && mode !== 'rail') { const s = R.stopped(); sigG.material.emissiveIntensity = s ? 1.4 : 0; sigR.material.emissiveIntensity = s ? 0 : 1.2; }
    if (mode === 'boat' || mode === 'car') {
      pods.forEach((g, i) => { g.position.set(off + wx[i], mode === 'boat' ? Math.sin(t * 2.2 + i) * 0.05 : (Math.abs(v) > 0.3 ? Math.abs(Math.sin(t * 20 + i)) * 0.03 : 0), ZT); g.rotation.x = mode === 'boat' ? Math.sin(t * 1.8 + i * 2) * 0.04 : 0; g.visible = !!g.userData.on && off > FAR[mode] + 1 && off < 23;
        if (g.userData.wh) g.userData.wh.forEach(w => { w.rotation.z -= dx / 0.3; }); });
      runes.forEach((r, k) => { r.position.x += raw * 0.4; if (r.position.x > 14) r.position.x = -14; r.scale.setScalar(1 + ((t * 0.6 + k * 0.3) % 1) * 0.8); r.material.opacity = 0.5 * (1 - ((t * 0.6 + k * 0.3) % 1)); });
    } else if (mode !== 'rail') {
      pods.forEach((g, i) => { g.position.set(wx[i], lift(i) + (mode !== 'magic' ? Math.sin(t * 1.6 + i) * 0.06 : 0), ZT); g.visible = !!g.userData.on && off < 15.5 && off > -4.4;
        if (g.userData.lights) { g.rotation.y = t * 0.6; g.userData.lights.forEach((l, k) => { l.material.emissiveIntensity = ((k + Math.floor(t * 6)) % 3 === 0) ? 1.6 : 0.3; }); g.userData.beam.material.opacity = off < 0.3 ? 0.18 + Math.sin(t * 4) * 0.06 : 0.04; } if (g.userData.fl) g.userData.fl.scale.setScalar(0.8 + Math.abs(Math.sin(t * 9 + i)) * 0.5); if (g.userData.halo) { g.userData.halo.rotation.z = t * 0.8; g.userData.halo.material.opacity = 0.35 + Math.sin(t * 3 + i) * 0.2; } });
      runes.forEach(r => { r.material.opacity = (mode === 'ufo' ? 0.6 : 0.35) + Math.sin(t * 1.7) * 0.15; });
    } else {
    train.visible = off > -39; train.position.x = off; train.position.y = TY + (Math.abs(v) > 0.3 ? Math.abs(Math.sin(t * 22)) * 0.025 : 0);
    wheels.forEach(w => { w.g.rotation.z -= dx / w.r; });
    const stopped = R.stopped(); sigG.material.emissiveIntensity = stopped ? 1.4 : 0; sigR.material.emissiveIntensity = stopped ? 0 : 1.2;
    puffT -= raw;
    if (Math.abs(v) > 0.6 && puffT <= 0 && train.visible) { puffT = 0.11; const p = puffs.find(x => x.life > 1.1); if (p) { p.life = 0; p.m.visible = true; p.m.position.set(off + loco.position.x + 0.85, TY + 2.5, ZT); } }
    puffs.forEach(p => { if (p.life > 1.1) { p.m.visible = false; return; } p.life += raw; p.m.position.y += raw * 1.5; p.m.position.x -= raw * 0.8; p.m.scale.setScalar(1 + p.life * 1.8); p.m.material.opacity = 0.85 * (1 - p.life / 1.1); })
    };
    balloons.forEach(b => { if (b.lamp) { b.g.material.emissiveIntensity = 0.8 + Math.sin(t * 3) * 0.5; return; } if (b.star) { b.g.rotation.y = t * 2 + b.ph; b.g.scale.setScalar(0.8 + Math.abs(Math.sin(t * 2 + b.ph)) * 0.5); return; } if (b.cloud) { b.g.position.x += raw * 0.3; if (b.g.position.x > 15) b.g.position.x = -15; return; } if (b.gem) { b.g.rotation.y = t + b.ph; b.g.position.y = 2.4 + Math.sin(t * 1.4 + b.ph) * 0.3; return; } b.g.rotation.z = Math.sin(t * 1.3 + b.ph) * 0.07; b.g.rotation.x = Math.cos(t * 1.1 + b.ph) * 0.05; });
    Object.keys(pets).forEach(k => {
      const p = pets[k]; let base = 0, bob = 0;
      if (p.ride >= 0) { p.x = R.wagonX(p.ride) + p.dx; p.z = ZT + 0.45; base = R.top(p.ride); }
      else { const d = Math.hypot(p.tx - p.x, p.tz - p.z), a = 1 - Math.exp(-raw * 3.2); p.x += (p.tx - p.x) * a; p.z += (p.tz - p.z) * a; if (d > 0.25) bob = Math.abs(Math.sin(t * 11)) * 0.22; }
      p.hop = Math.max(0, p.hop - raw);
      p.sp.position.set(p.x, base + bob + Math.abs(Math.sin(p.hop * 9)) * 0.6 * Math.min(1, p.hop * 2), p.z); p.sh.position.set(p.x, base + 0.03, p.z); p.sh.visible = p.ride < 0;
    });
    strollers.forEach(s => {
      if (s.fly) { const x = ((t * 2.4) % 44) - 22; s.sp.position.set(x, 6.2 + Math.sin(t * 2.3) * 0.4, -7); }
      else s.sp.position.set(Math.sin(t * 0.16 + s.ph) * 7 + s.ph * 0.9, Math.abs(Math.sin(t * 6 + s.ph * 3)) * 0.13, -5.4 - (s.ph % 1) * 0.8);
    });
  };
  return R;
})();

/* ---- 65-straps.js ---- */
/* สายเป้แนบตัว (10 ธ.ค. 69 ครูแจ้ง: สายกระเป๋าที่สะพายห้อยลอยหน้าอก ไม่ถูกต้อง)
   ชิ้นเป้เดิมมีสายห้อยเป็นห่วงลอยหน้าเสื้อ › ตัดสายส่วนหน้าทิ้ง แล้วสร้างสายใหม่ที่วิ่งจากหลังกระเป๋า ข้ามไหล่ แนบหน้าอก แล้วลอดใต้รักแร้กลับไปก้นกระเป๋า
   สายใหม่ผูกกับโครงกระดูกของเสื้อ และใช้น้ำหนักกระดูกของจุดเสื้อที่ใกล้ที่สุด จึงขยับตามเสื้อทุกท่า */
const Straps = (() => {
  const S = {};
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // ผิวนอกของเสื้อตามแนวรัศมีจากแกนลำตัว (ระนาบ y-z ที่ x คงที่): คืนระยะสูงสุดของจุดเสื้อในช่วงมุมนั้น
  function shell(pos, sx, cy, cz) {
    const bins = new Float32Array(72).fill(0);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i); if (Math.abs(x - sx) > 0.022) continue;
      const dy = pos.getY(i) - cy, dz = pos.getZ(i) - cz, r = Math.hypot(dy, dz);
      const b = Math.floor(((Math.atan2(dy, dz) * 180 / Math.PI) + 360) % 360 / 5); if (r > bins[b]) bins[b] = r;
    }
    // ช่องที่ไม่มีจุดเสื้อ ใช้ค่าข้างเคียง
    for (let k = 0; k < 3; k++) for (let b = 0; b < 72; b++) if (!bins[b]) bins[b] = Math.max(bins[(b + 71) % 72], bins[(b + 1) % 72]);
    return (deg) => { const f = (((deg % 360) + 360) % 360) / 5, a = Math.floor(f) % 72, c = (a + 1) % 72, t = f - Math.floor(f); return bins[a] * (1 - t) + bins[c] * t; };
  }
  function ribbon(pts, nrm, w, th) {
    const P = [], I = [];
    for (let i = 0; i < pts.length; i++) {
      const t = pts[Math.min(pts.length - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize(), n = nrm[i], b = t.clone().cross(n).normalize().multiplyScalar(w / 2);
      const o = pts[i].clone().addScaledVector(n, th);
      [pts[i].clone().sub(b), pts[i].clone().add(b), o.clone().add(b), o.clone().sub(b)].forEach(p => P.push(p.x, p.y, p.z));
    }
    for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < 4; s++) {
      const a = i * 4 + s, c = i * 4 + (s + 1) % 4, a2 = a + 4, c2 = c + 4; I.push(a, a2, c, c, a2, c2);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  S.fix = function (hero) {
    if (!hero || !hero.look || hero.look.back == null) return;
    // ชิ้นหลังที่มีสายห้อยหน้าอก: ชื่อชิ้น › วัสดุที่เป็นสาย (เป้ ตุ๊กตาหมี กระบอกลูกธนู)
    const STRAP = { back_backpack: 'secondary', back_teddy: 'accent', back_quiver: 'secondary' };
    const ch = Catalog.chars.find(c => c.id === hero.look.back), part = ch && ch.g && ch.g.back && ch.g.back.part; if (!STRAP[part]) return;
    const strap = hero.meshes.find(m => m.name === 'back:' + STRAP[part]), bag = hero.meshes.find(m => m.name === 'back:primary');
    if (!strap || !bag) return;
    const shirt = hero.meshes.find(m => m.name === 'top:primary') || hero.meshes.find(m => m.name === 'body:skin'); if (!shirt) return;
    // 1) ตัดสายเดิมส่วนที่ออกมาหน้ากระเป๋า (z > -0.15) ทิ้ง เหลือขอบตกแต่งบนตัวกระเป๋า
    const og = strap.geometry, op = og.attributes.position, idx = og.index ? og.index.array : Array.from({ length: op.count }, (_, i) => i), keep = [];
    for (let i = 0; i < idx.length; i += 3) if ([0, 1, 2].every(k => op.getZ(idx[i + k]) < -0.15)) keep.push(idx[i], idx[i + 1], idx[i + 2]);
    const ng = og.clone(); ng.setIndex(keep);
    strap.geometry = ng; hero.outlines.forEach(o => { if (o.geometry === og) o.geometry = ng; });
    // 2) สายใหม่ 2 เส้น: ตามผิวเสื้อ ระนาบ y-z (กลางลำตัว cy cz) จากหลังบน › ไหล่ › หน้าอก แล้วลอดรักแร้ไปก้นกระเป๋า
    const sp = shirt.geometry.attributes.position, bb = new THREE.Box3().setFromBufferAttribute(sp);
    const bagB = new THREE.Box3().setFromBufferAttribute(bag.geometry.attributes.position);
    const cy = bb.min.y + (bb.max.y - bb.min.y) * 0.45, cz = (bb.min.z + bb.max.z) / 2, half = (bb.max.x - bb.min.x) / 2, TH = 0.007, GAP = 0.005;
    const sw = hero.meshes.find(m => m.name === 'top:primary') ? shirt : shirt;
    const skI = sw.geometry.attributes.skinIndex, skW = sw.geometry.attributes.skinWeight;
    [-1, 1].forEach(side => {
      const sx = side * Math.min(0.075, half * 0.5), r = shell(sp, sx, cy, cz), pts = [], nrm = [];
      // มุม 0 = ด้านหน้า (z+) 90 = บน (y+) 180 = หลัง: จากหลังบน (150°) ข้ามไหล่ลงมาหน้าอก (-28°)
      for (let d = 150; d >= -14; d -= 6) { const a = d * Math.PI / 180, n = V(0, Math.sin(a), Math.cos(a)); pts.push(V(sx, cy, cz).addScaledVector(n, r(d) + GAP)); nrm.push(n); }
      // ปลายสายโค้งเข้าใต้รักแร้ (มุดเข้าในตัว มองไม่เห็นปลาย) ไม่ยื่นออกข้างเอว
      const last = pts[pts.length - 1];
      [[0.03, 0.006, -0.035], [0.05, 0.012, -0.08]].forEach(([dx, dy, dz]) => { pts.push(V(sx + side * dx, last.y + dy, last.z + dz)); nrm.push(V(side * 0.6, 0, 0.8).normalize()); });
      const g = ribbon(pts, nrm, 0.034, TH), gp = g.attributes.position, n = gp.count;
      // น้ำหนักกระดูกจากจุดเสื้อที่ใกล้ที่สุด
      const si = new Float32Array(n * 4), swt = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        let best = 0, bd = 1e9; const x = gp.getX(i), y = gp.getY(i), z = gp.getZ(i);
        for (let j = 0; j < sp.count; j++) { const dx = sp.getX(j) - x, dy = sp.getY(j) - y, dz = sp.getZ(j) - z, dd = dx * dx + dy * dy + dz * dz; if (dd < bd) { bd = dd; best = j; } }
        for (let k = 0; k < 4; k++) { si[i * 4 + k] = skI.getComponent(best, k); swt[i * 4 + k] = skW.getComponent(best, k); }
      }
      g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(swt, 4));
      const m = new THREE.SkinnedMesh(g, strap.material); m.name = 'back:strap'; m.position.copy(sw.position); m.quaternion.copy(sw.quaternion); m.scale.copy(sw.scale);
      m.bind(sw.skeleton, sw.bindMatrix); m.castShadow = true; m.frustumCulled = false; sw.parent.add(m); hero.meshes.push(m);
      const ol = hero.outlines.find(o => o.geometry === ng);
      if (ol) { const o = new THREE.SkinnedMesh(g, ol.material); o.position.copy(m.position); o.quaternion.copy(m.quaternion); o.scale.copy(m.scale); o.bind(sw.skeleton, sw.bindMatrix); o.frustumCulled = false; sw.parent.add(o); }
    });
  };
  return S;
})();

/* ---- 68-places.js ---- */
/* ฉากแผนที่ชุดใหม่ (10 ธ.ค. 69 ครูสั่ง: แต่ละด่านต่างกัน มีชิงช้าสวรรค์ งานวัด ฯลฯ พื้นผิวใหม่ ไม่เอามาจากเกมเดิม)
   สร้างฉากเองทั้งหมด ไม่ใช้โลกของเกมฮีโร่ประถม: ท้องฟ้า แสง พื้นผิวภาพเจนใหม่ (assets/ground) และสิ่งปลูกสร้างประจำฉาก (ของประกอบฉาก ไม่ใช่ตัวละคร)
   Places.build(kind, tall) › { scene, tick(t) } · kind = fair งานวัด | park สวนสนุก | meadow ทุ่งดอกไม้ | beach ชายหาด | farm ฟาร์ม | candy เมืองขนม | garden สวนไทย | river ริมน้ำ
   ใส่ ':night' ต่อท้าย = ฉากเย็น ไฟประดับสว่าง */
const Places = (() => {
  const P = {};
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const mats = {};
  const M = (c, o) => { const k = c + JSON.stringify(o || {}); return mats[k] || (mats[k] = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.62, metalness: 0 }, o || {}))); };
  const G = (m, geo, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; o.receiveShadow = true; return o; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (rt, rb, h, s) => new THREE.CylinderGeometry(rt, rb, h, s || 16), sph = (r, s) => new THREE.SphereGeometry(r, s || 14, Math.max(8, (s || 14) * 0.7 | 0)), cone = (r, h, s) => new THREE.ConeGeometry(r, h, s || 16);
  const grp = (...a) => { const g = new THREE.Group(); a.forEach(o => o && g.add(o)); return g; };
  const at = (o, x, y, z, ry, s) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; if (s) o.scale.setScalar(s); return o; };
  const PAL = ['#ff6b8b', '#ffb020', '#4cc3ff', '#7ed957', '#b78bff', '#ff8a3d', '#ffe066'];
  const glowM = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9, roughness: 0.4 });
  /* ---------- ของประกอบฉาก ---------- */
  function ferris(R, cols) {   // ชิงช้าสวรรค์: วงล้อหมุน กระเช้าห้อยตั้งตรงเสมอ
    const g = new THREE.Group(), wheel = new THREE.Group(); wheel.position.y = R + 0.6; g.add(wheel);
    [-0.35, 0.35].forEach(z => { const t = G(M('#ffffff'), new THREE.TorusGeometry(R, 0.09, 8, 48), 0, 0, z); wheel.add(t); const t2 = G(M('#ff6b8b'), new THREE.TorusGeometry(R * 0.55, 0.06, 8, 36), 0, 0, z); wheel.add(t2); });
    const N = 10, cabs = [];
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, sp = G(M('#ffffff'), box(0.06, R, 0.06), Math.cos(a) * R / 2, Math.sin(a) * R / 2, 0); sp.rotation.z = a - Math.PI / 2; wheel.add(sp);
      const cab = grp(G(M(cols[i % cols.length]), cyl(0.36, 0.3, 0.5, 12), 0, -0.45, 0), G(M('#ffffff'), cone(0.42, 0.28, 12), 0, -0.07, 0)); cab.position.set(Math.cos(a) * R, Math.sin(a) * R, 0); wheel.add(cab); cabs.push(cab); }
    wheel.add(G(M('#ffe066'), cyl(0.35, 0.35, 0.9, 16), 0, 0, 0)).rotation.x = Math.PI / 2;
    [-1, 1].forEach(s => [-0.6, 0.6].forEach(z => { const l = G(M('#e9eef7'), box(0.16, R + 1.2, 0.16), s * R * 0.32, (R + 0.6) / 2, z); l.rotation.z = -s * 0.32; g.add(l); }));
    g.add(G(M('#5b6784'), box(R * 1.3, 0.25, 1.6), 0, 0.12, 0));
    g.userData.tick = (t) => { wheel.rotation.z = t * 0.18; cabs.forEach(c => { c.rotation.z = -wheel.rotation.z; }); };
    return g;
  }
  function carousel(r) {   // ม้าหมุนแบบถ้วยกาแฟ (ไม่ใช้ตัวม้า)
    const g = new THREE.Group(), rot = new THREE.Group(); g.add(rot);
    g.add(G(M('#ffffff'), cyl(r, r * 1.05, 0.35, 32), 0, 0.17, 0));
    for (let i = 0; i < 12; i++) rot.add(G(M(i % 2 ? '#ff6b8b' : '#ffffff'), cone(r * 1.15, 1.2, 12), 0, 3.0, 0)).visible = i === 0;
    const roof = G(M('#ff6b8b'), cone(r * 1.15, 1.3, 16), 0, 3.05, 0); rot.add(roof); rot.add(G(M('#ffe066'), sph(0.2), 0, 3.8, 0));
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; rot.add(G(M(i % 2 ? '#ffe066' : '#ffffff'), box(0.5, 0.25, 0.12), Math.cos(a) * r * 1.08, 2.35, Math.sin(a) * r * 1.08)).rotation.y = -a + Math.PI / 2; }
    rot.add(G(M('#ffe066'), cyl(0.18, 0.18, 2.4, 10), 0, 1.4, 0));
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, c = PAL[i % PAL.length], x = Math.cos(a) * r * 0.68, z = Math.sin(a) * r * 0.68;
      rot.add(G(M('#ffffff'), cyl(0.04, 0.04, 2.0, 6), x, 1.4, z)); const cup = G(M(c), cyl(0.42, 0.28, 0.45, 16), x, 0.7, z); rot.add(cup); rot.add(G(M('#ffffff'), new THREE.TorusGeometry(0.42, 0.05, 6, 20), x, 0.92, z)).rotation.x = Math.PI / 2; }
    g.userData.tick = (t) => { rot.rotation.y = t * 0.45; };
    return g;
  }
  function stall(c, night) {   // ซุ้มร้านงานวัด กันสาดลายทาง
    const g = new THREE.Group();
    g.add(G(M('#c98b4f'), box(2.0, 0.8, 0.9), 0, 0.4, 0));
    [[-0.95, -0.42], [0.95, -0.42], [-0.95, 0.42], [0.95, 0.42]].forEach(([x, z]) => g.add(G(M('#8a5a2b'), cyl(0.05, 0.05, 2.0, 6), x, 1.0, z)));
    for (let i = 0; i < 6; i++) { const s = G(M(i % 2 ? '#ffffff' : c), box(0.36, 0.06, 1.25), -0.9 + i * 0.36, 2.05, 0.1); s.rotation.x = -0.25; g.add(s); }
    for (let i = 0; i < 5; i++) g.add(G(night ? glowM(PAL[i]) : M(PAL[(i + 2) % PAL.length]), sph(0.13, 10), -0.7 + i * 0.35, 0.92, 0.1));
    return g;
  }
  function bulbs(a, b, n, sag, night) {   // ไฟประดับห้อยเป็นสาย
    const g = new THREE.Group(), pts = [];
    for (let i = 0; i <= n; i++) { const u = i / n, p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * sag; pts.push(p); if (i && i < n) g.add(G(night ? glowM(PAL[i % PAL.length]) : M(PAL[i % PAL.length], { emissive: PAL[i % PAL.length], emissiveIntensity: 0.25 }), sph(0.09, 8), p.x, p.y - 0.08, p.z)); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#5b6784' })));
    return g;
  }
  function flags(a, b, n) {   // ธงทิวสามเหลี่ยม
    const g = bulbs(a, b, 1, 0.3, false); g.clear();
    const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * 0.4; pts.push(p); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#ffffff' })));
    for (let i = 0; i < n; i++) { const p = pts[i].clone().lerp(pts[i + 1], 0.5), f = G(M(PAL[i % PAL.length], { side: THREE.DoubleSide }), cone(0.16, 0.36, 3), p.x, p.y - 0.2, p.z); f.rotation.x = Math.PI; f.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); g.add(f); }
    return g;
  }
  function thaiRoof(w, d, h, c) {   // หลังคาจั่วทรงไทยซ้อนชั้น + ช่อฟ้าสีทอง
    const g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(0, h); sh.lineTo(w / 2, 0); sh.lineTo(-w / 2, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); geo.translate(0, 0, -d / 2);
    g.add(G(M(c), geo)); g.add(G(M('#f0c03a', { metalness: 0.3, roughness: 0.4 }), box(0.08, 0.08, d + 0.1), 0, h, 0));
    [-1, 1].forEach(s => { const t = G(M('#f0c03a', { metalness: 0.3, roughness: 0.4 }), cone(0.07, 0.6, 6), 0, h + 0.2, s * d / 2); t.rotation.x = s * 0.6; g.add(t); });
    return g;
  }
  function temple() {   // โบสถ์วัด
    const g = new THREE.Group();
    g.add(G(M('#ffffff'), box(4.2, 0.5, 6.2), 0, 0.25, 0)); g.add(G(M('#fbf6ec'), box(3.4, 2.2, 5.2), 0, 1.6, 0));
    for (let i = -2; i <= 2; i++) g.add(G(M('#f0c03a'), box(0.5, 1.1, 0.06), i * 0.6, 1.6, 2.62));
    const r1 = thaiRoof(4.4, 5.8, 1.9, '#d6402f'); r1.position.y = 2.7; g.add(r1);
    const r2 = thaiRoof(3.4, 4.4, 1.6, '#2f6fd6'); r2.position.set(0, 3.6, 0.2); g.add(r2);
    const r3 = thaiRoof(2.2, 3.0, 1.2, '#d6402f'); r3.position.set(0, 4.5, 0.3); g.add(r3);
    for (let i = 0; i < 3; i++) g.add(G(M('#ffffff'), box(1.6 - i * 0.2, 0.18, 0.5), 0, 0.09 + i * 0.18, 3.3 - i * 0.3));
    return g;
  }
  function chedi() { return grp(G(M('#ffffff'), cyl(1.3, 1.5, 0.6, 20), 0, 0.3, 0), G(M('#ffffff'), sph(1.0, 20), 0, 1.3, 0), G(M('#f0c03a', { metalness: 0.4, roughness: 0.35 }), cone(0.45, 2.4, 16), 0, 3.2, 0)); }
  function tree(c, s) { const t = grp(G(M('#8a5a2b'), cyl(0.12, 0.18, 1.0, 8), 0, 0.5, 0), G(M(c || '#5ccf6a'), sph(0.75, 12), 0, 1.45, 0), G(M(c || '#5ccf6a'), sph(0.55, 12), 0.35, 1.15, 0.2)); if (s) t.scale.setScalar(s); return t; }
  function pine(s) { return at(grp(G(M('#8a5a2b'), cyl(0.1, 0.14, 0.6, 8), 0, 0.3, 0), G(M('#3fb36b'), cone(0.8, 1.3, 10), 0, 1.1, 0), G(M('#4cc47a'), cone(0.6, 1.0, 10), 0, 1.75, 0)), 0, 0, 0, 0, s || 1); }
  function palm() { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const s = G(M('#b98552'), cyl(0.12, 0.15, 0.55, 8), Math.sin(i * 0.25) * 0.3, 0.28 + i * 0.5, 0); s.rotation.z = -0.12; g.add(s); }
    for (let i = 0; i < 6; i++) { const l = G(M('#43c06b'), box(1.6, 0.06, 0.38), 0, 0, 0); const a = i / 6 * Math.PI * 2; l.position.set(0.55 + Math.cos(a) * 0.7, 3.05, Math.sin(a) * 0.7); l.rotation.set(0, -a, -0.35); g.add(l); }
    g.add(G(M('#8a5a2b'), sph(0.14, 8), 0.5, 2.9, 0.12)); return g; }
  function bush(c) { return grp(G(M(c || '#4cc47a'), sph(0.45, 10), 0, 0.32, 0), G(M(c || '#4cc47a'), sph(0.35, 10), 0.4, 0.26, 0.1)); }
  function flowerBed(n, rnd) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const x = (rnd() - 0.5) * 2.2, z = (rnd() - 0.5) * 1.2; g.add(G(M('#3fa75a'), cyl(0.02, 0.02, 0.35, 4), x, 0.17, z)); g.add(G(M(PAL[i % PAL.length]), sph(0.12, 8), x, 0.38, z)); } return g; }
  function balloons(rnd) { const g = new THREE.Group(), bs = []; for (let i = 0; i < 5; i++) { const x = (rnd() - 0.5) * 0.8, z = (rnd() - 0.5) * 0.6, y = 2.6 + rnd() * 0.7, b = G(M(PAL[i % PAL.length], { roughness: 0.3 }), sph(0.32, 12), x, y, z); b.scale.y = 1.2; g.add(b); bs.push(b);
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0.9, 0), V(x, y - 0.38, z)]), new THREE.LineBasicMaterial({ color: '#ffffff' }))); }
    g.add(G(M('#8a5a2b'), box(0.5, 0.9, 0.5), 0, 0.45, 0)); g.userData.tick = (t) => bs.forEach((b, i) => { b.position.y += Math.sin(t * 1.6 + i) * 0.002; }); return g; }
  function hotAir(c, c2) { const g = new THREE.Group(), env = G(M(c), sph(1.1, 18), 0, 2.2, 0); env.scale.y = 1.2; g.add(env);
    for (let i = 0; i < 6; i++) { const s = G(M(c2), box(0.12, 2.2, 0.03), 0, 2.2, 0); s.rotation.y = i / 6 * Math.PI; s.position.y = 2.2; s.scale.z = 40; s.visible = false; g.add(s); }
    g.add(G(M(c2), new THREE.TorusGeometry(1.0, 0.12, 8, 28), 0, 2.3, 0)).rotation.x = Math.PI / 2;
    g.add(G(M('#b98552'), cyl(0.35, 0.3, 0.4, 10), 0, 0.5, 0)); [-1, 1].forEach(s => [-1, 1].forEach(r => g.add(G(M('#8a5a2b'), cyl(0.015, 0.015, 0.9, 4), s * 0.25, 1.05, r * 0.25))));
    const y0 = Math.random() * 6; g.userData.tick = (t) => { g.position.y = 3 + Math.sin(t * 0.6 + y0) * 0.35; }; return g; }
  function windmill(c) { const g = new THREE.Group(), bl = new THREE.Group(); g.add(G(M(c || '#ffffff'), cyl(0.55, 0.95, 3.4, 10), 0, 1.7, 0)); g.add(G(M('#d6402f'), cone(0.75, 0.9, 10), 0, 3.85, 0));
    bl.position.set(0, 3.2, 0.75); g.add(bl); for (let i = 0; i < 4; i++) { const b = G(M('#fff6dd'), box(0.32, 1.9, 0.04), 0, 0.95, 0); const p = new THREE.Group(); p.rotation.z = i * Math.PI / 2; p.add(b); bl.add(p); }
    bl.add(G(M('#8a5a2b'), sph(0.14, 8))); g.userData.tick = (t) => { bl.rotation.z = t * 0.8; }; return g; }
  function barn() { const g = new THREE.Group(); g.add(G(M('#d6402f'), box(3.2, 2.2, 2.6), 0, 1.1, 0)); const r = thaiRoof(3.6, 2.9, 1.3, '#7a4a2a'); r.children.slice(1).forEach(c => r.remove(c)); r.position.y = 2.2; r.rotation.y = Math.PI / 2; g.add(r);
    g.add(G(M('#ffffff'), box(1.2, 1.4, 0.06), 0, 0.7, 1.32)); g.add(G(M('#ffffff'), box(0.08, 1.6, 0.07), 0, 0.75, 1.34)).rotation.z = 0.7; return g; }
  function silo() { return grp(G(M('#cfd6e2', { metalness: 0.25 }), cyl(0.7, 0.7, 3.4, 18), 0, 1.7, 0), G(M('#9aa6bb', { metalness: 0.3 }), sph(0.72, 18), 0, 3.4, 0)); }
  function hay() { const h = G(M('#f2c94c'), cyl(0.5, 0.5, 0.8, 16), 0, 0.5, 0); h.rotation.z = Math.PI / 2; return grp(h); }
  function fence(len) { const g = new THREE.Group(); for (let i = 0; i <= len; i++) g.add(G(M('#ffffff'), box(0.1, 0.7, 0.1), i * 0.6 - len * 0.3, 0.35, 0)); [0.25, 0.55].forEach(y => g.add(G(M('#ffffff'), box(len * 0.6 + 0.1, 0.08, 0.06), 0, y, 0))); return g; }
  function umbrella(c) { const g = new THREE.Group(); g.add(G(M('#ffffff'), cyl(0.04, 0.04, 2.0, 6), 0, 1.0, 0)); for (let i = 0; i < 8; i++) { const s = G(M(i % 2 ? '#ffffff' : c, { side: THREE.DoubleSide }), new THREE.ConeGeometry(1.1, 0.5, 8, 1, true, i / 8 * Math.PI * 2, Math.PI / 4), 0, 2.1, 0); g.add(s); }
    g.add(G(M('#ffffff'), box(0.7, 0.06, 1.5), 0.9, 0.2, 0.3)); return g; }
  function sandcastle() { const g = new THREE.Group(), S = M('#f0cf8a'); g.add(G(S, box(1.6, 0.6, 1.6), 0, 0.3, 0)); [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].forEach(([x, z]) => { g.add(G(S, cyl(0.28, 0.32, 1.1, 10), x, 0.55, z)); g.add(G(S, cone(0.32, 0.4, 10), x, 1.3, z)); });
    g.add(G(S, cyl(0.4, 0.45, 1.5, 12), 0, 0.75, 0)); g.add(G(M('#ff6b8b'), box(0.3, 0.2, 0.02), 0.15, 1.9, 0)); g.add(G(M('#ffffff'), cyl(0.015, 0.015, 0.5, 4), 0, 1.75, 0)); return g; }
  function lighthouse() { const g = new THREE.Group(); for (let i = 0; i < 5; i++) g.add(G(M(i % 2 ? '#ffffff' : '#ff5a5a'), cyl(0.62 - i * 0.07, 0.68 - i * 0.07, 0.9, 16), 0, 0.45 + i * 0.9, 0));
    g.add(G(glowM('#ffe066'), cyl(0.4, 0.4, 0.5, 12), 0, 4.75, 0)); g.add(G(M('#ff5a5a'), cone(0.55, 0.6, 12), 0, 5.3, 0)); return g; }
  function lolly(c) { const g = new THREE.Group(); g.add(G(M('#ffffff'), cyl(0.07, 0.07, 2.4, 8), 0, 1.2, 0)); const d = G(M(c, { roughness: 0.3 }), cyl(0.8, 0.8, 0.2, 24), 0, 2.6, 0); d.rotation.x = Math.PI / 2; g.add(d);
    const sw = G(M('#ffffff', { roughness: 0.3 }), new THREE.TorusGeometry(0.45, 0.07, 6, 24), 0, 2.6, 0.11); g.add(sw); return g; }
  function cupcake(c) { return grp(G(M('#ffb3c7'), cyl(1.0, 0.75, 1.2, 16), 0, 0.6, 0), G(M(c || '#ffffff', { roughness: 0.4 }), sph(1.05, 16), 0, 1.4, 0), G(M('#ff3d5a', { roughness: 0.3 }), sph(0.22, 10), 0, 2.45, 0), G(M('#7a4a2a'), box(0.5, 0.7, 0.05), 0, 0.45, 0.98)); }
  function cane() { const g = new THREE.Group(); for (let i = 0; i < 8; i++) g.add(G(M(i % 2 ? '#ffffff' : '#ff3d5a', { roughness: 0.3 }), cyl(0.14, 0.14, 0.3, 10), 0, 0.15 + i * 0.3, 0)); const h = G(M('#ff3d5a', { roughness: 0.3 }), new THREE.TorusGeometry(0.35, 0.14, 8, 16, Math.PI), -0.35, 2.4, 0); g.add(h); return g; }
  function sala() { const g = new THREE.Group(); g.add(G(M('#ffffff'), box(2.6, 0.3, 2.6), 0, 0.15, 0)); [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]].forEach(([x, z]) => g.add(G(M('#b5651d'), cyl(0.09, 0.09, 1.9, 8), x, 1.2, z)));
    const r = thaiRoof(3.0, 3.0, 1.3, '#d6402f'); r.position.y = 2.15; g.add(r); return g; }
  function pond(r) { const g = new THREE.Group(), w = new THREE.Mesh(new THREE.CircleGeometry(r, 36), M('#5cc8f0', { roughness: 0.15, metalness: 0.1 })); w.rotation.x = -Math.PI / 2; w.position.y = 0.03; w.receiveShadow = true; g.add(w);
    const rim = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.25, 36), M('#d9d2c3')); rim.rotation.x = -Math.PI / 2; rim.position.y = 0.04; g.add(rim);
    for (let i = 0; i < 5; i++) { const a = i * 1.3, x = Math.cos(a) * r * 0.55, z = Math.sin(a) * r * 0.55, pad = new THREE.Mesh(new THREE.CircleGeometry(0.3, 12), M('#43c06b')); pad.rotation.x = -Math.PI / 2; pad.position.set(x, 0.05, z); g.add(pad); if (i % 2 === 0) g.add(G(M('#ff8fb8'), cone(0.16, 0.3, 6), x, 0.2, z)); }
    return g; }
  function boat(c) { const g = new THREE.Group(), h = G(M(c), box(1.8, 0.35, 0.6), 0, 0.15, 0); g.add(h); [-1, 1].forEach(s => { const t = G(M(c), cone(0.3, 0.5, 4), s * 1.05, 0.15, 0); t.rotation.z = -s * Math.PI / 2; g.add(t); }); g.add(G(M('#f2c94c'), cone(0.45, 0.35, 12), 0, 0.55, 0));
    const y0 = Math.random() * 5; g.userData.tick = (t) => { g.position.y = Math.sin(t * 1.4 + y0) * 0.05; g.rotation.z = Math.sin(t * 1.1 + y0) * 0.04; }; return g; }
  function stiltHouse(c) { const g = new THREE.Group(); [[-0.8, -0.6], [0.8, -0.6], [-0.8, 0.6], [0.8, 0.6]].forEach(([x, z]) => g.add(G(M('#8a5a2b'), cyl(0.07, 0.07, 1.2, 6), x, 0.6, z))); g.add(G(M('#c98b4f'), box(2.0, 1.2, 1.5), 0, 1.8, 0));
    const r = thaiRoof(2.4, 1.9, 1.0, c); r.position.y = 2.4; r.rotation.y = Math.PI / 2; g.add(r); g.add(G(M('#ffe9b0'), box(0.4, 0.4, 0.05), 0.4, 1.9, 0.76)); return g; }
  function bridge() { const g = new THREE.Group(), c = new THREE.QuadraticBezierCurve3(V(-2.2, 0.1, 0), V(0, 1.4, 0), V(2.2, 0.1, 0));
    for (let i = 0; i <= 10; i++) { const p = c.getPoint(i / 10), pl = G(M('#c98b4f'), box(0.42, 0.1, 1.4), p.x, p.y, 0); pl.rotation.z = Math.atan2(c.getTangent(i / 10).y, c.getTangent(i / 10).x); g.add(pl); }
    [-0.7, 0.7].forEach(z => g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(-2.2, 0.8, z), V(0, 2.1, z), V(2.2, 0.8, z)), 16, 0.05, 6), M('#d6402f')))); return g; }
  function coaster(len, hgt) {   // รางรถไฟเหาะเตี้ย ๆ มีรถวิ่ง
    const g = new THREE.Group(), pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, a = u * Math.PI * 2; pts.push(V(Math.cos(a) * len, 1.0 + (Math.sin(a * 2) * 0.5 + 0.5) * hgt, Math.sin(a) * len * 0.4)); }
    const cv = new THREE.CatmullRomCurve3(pts, true); g.add(G(M('#ff6b8b'), new THREE.TubeGeometry(cv, 120, 0.1, 6, true)));
    for (let i = 0; i < 12; i++) { const p = cv.getPoint(i / 12); g.add(G(M('#e9eef7'), cyl(0.06, 0.06, p.y, 6), p.x, p.y / 2, p.z)); }
    const car = grp(G(M('#ffe066'), box(0.7, 0.35, 0.45), 0, 0.25, 0), G(M('#4cc3ff'), box(0.6, 0.35, 0.45), -0.75, 0.25, 0)); g.add(car);
    g.userData.tick = (t) => { const u = (t * 0.06) % 1, p = cv.getPoint(u), q = cv.getPoint((u + 0.01) % 1); car.position.copy(p); car.lookAt(q); car.rotateY(-Math.PI / 2); };
    return g; }
  function water(w, d) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M('#4fc0ee', { roughness: 0.12, metalness: 0.1 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.04; m.receiveShadow = true;
    const g = grp(m); for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.08), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.7 })); s.rotation.x = -Math.PI / 2; s.position.set((Math.random() - 0.5) * w * 0.9, 0.06, (Math.random() - 0.5) * d * 0.9); g.add(s); }
    g.userData.tick = (t) => g.children.forEach((c, i) => { if (i) c.position.x += Math.sin(t + i) * 0.003; }); return g; }

  /* ---------- จัดฉาก ---------- */
  // จุดวางของ: B = ด้านหลังทาง (เห็นด้านบนจอ) · L/R = ข้างทาง · จอนอน ทางกว้าง x -6.3..6.3 z 1.4..4.4 · จอตั้ง ทางแคบ x ±1.9 z -5..9
  const SPOT = {
    W: { B: [0, -6.5], BL: [-7.5, -4.2], BR: [7.5, -4.2], FL: [-13, -8.5], FR: [13, -8.5], L: [-10.3, 1.2], R: [10.6, -0.6], mid: [[-4, -2.2], [3.5, -2.0], [-1, -2.6]] },
    T: { B: [0, -11.5], BL: [-4.6, -8.2], BR: [4.6, -8.2], FL: [-5.2, -13.5], FR: [5.2, -13.5], L: [-4.8, 2.0], R: [4.8, 5.5], mid: [[-4.6, -3.0], [4.6, -1.2], [-4.6, 7.8]] }
  };
  const SET = {
    fair: { sky: ['#bfe8ff', '#fff1d6'], tint: '#ffffff', B: () => temple(), BL: () => ferris(2.6, PAL), BR: () => chedi(), FL: () => tree('#43b45a', 1.6), FR: () => tree('#43b45a', 1.6), L: (r, n) => stall('#ff6b8b', n), R: (r, n) => stall('#4cc3ff', n), mid: [(r, n) => stall('#ffb020', n), (r) => balloons(r), (r, n) => stall('#7ed957', n)], deco: ['bush', 'tree'], lights: true },
    park: { sky: ['#a8e0ff', '#ffe3f1'], tint: '#ffffff', B: () => ferris(3.4, ['#ff6b8b', '#ffb020', '#4cc3ff', '#7ed957', '#b78bff']), BL: () => carousel(1.7), BR: () => coaster(2.6, 1.6), FL: () => hotAir('#ff6b8b', '#ffffff'), FR: () => hotAir('#4cc3ff', '#ffe066'), L: (r) => balloons(r), R: (r, n) => stall('#b78bff', n), mid: [(r) => balloons(r), () => tree('#5ccf6a'), (r, n) => stall('#ff8a3d', n)], deco: ['bush', 'flowers'], flags: true },
    meadow: { sky: ['#9fdcff', '#f3ffe8'], tint: '#ffffff', B: () => windmill('#ffffff'), BL: () => hotAir('#ffb020', '#ff6b8b'), BR: () => windmill('#ffe9b0'), FL: () => tree('#3fb36b', 1.8), FR: () => hotAir('#b78bff', '#ffffff'), L: (r) => flowerBed(26, r), R: (r) => flowerBed(26, r), mid: [(r) => flowerBed(20, r), () => tree('#5ccf6a', 1.2), (r) => flowerBed(20, r)], deco: ['flowers', 'tree'] },
    beach: { sky: ['#8fd8ff', '#fff6dc'], tint: '#ffffff', sea: true, B: () => lighthouse(), BL: () => palm(), BR: () => sandcastle(), FL: () => boat('#ff6b8b'), FR: () => boat('#ffe066'), L: () => umbrella('#ff6b8b'), R: () => umbrella('#4cc3ff'), mid: [() => palm(), () => sandcastle(), () => umbrella('#ffb020')], deco: ['palm'] },
    farm: { sky: ['#a8e0ff', '#fff8e0'], tint: '#ffffff', B: () => barn(), BL: () => silo(), BR: () => windmill('#ffffff'), FL: () => tree('#3fb36b', 1.6), FR: () => pine(1.6), L: () => hay(), R: () => fence(6), mid: [() => hay(), () => fence(4), () => hay()], deco: ['tree', 'bush'] },
    candy: { sky: ['#ffd1ec', '#fff3d6'], tint: '#ffffff', B: () => cupcake('#ffffff'), BL: () => lolly('#ff6b8b'), BR: () => cupcake('#b78bff'), FL: () => cane(), FR: () => lolly('#4cc3ff'), L: () => cane(), R: () => lolly('#ffb020'), mid: [() => lolly('#7ed957'), () => cupcake('#ffe066'), () => cane()], deco: ['lolly'] },
    garden: { sky: ['#b5e6ff', '#f4fff0'], tint: '#ffffff', B: () => sala(), BL: () => pond(2.2), BR: () => chedi(), FL: () => tree('#2f9e57', 1.8), FR: () => tree('#2f9e57', 1.8), L: () => pond(1.4), R: () => sala(), mid: [() => tree('#3fb36b', 1.1), (r) => flowerBed(14, r), () => bush('#3fb36b')], deco: ['tree', 'bush'] },
    river: { sky: ['#9fdcff', '#eafbff'], tint: '#ffffff', river: true, B: () => bridge(), BL: () => stiltHouse('#d6402f'), BR: () => stiltHouse('#2f6fd6'), FL: () => boat('#ff8a3d'), FR: () => boat('#7ed957'), L: () => tree('#3fb36b', 1.3), R: () => stiltHouse('#ff8a3d'), mid: [() => tree('#5ccf6a'), () => bush(), (r) => flowerBed(12, r)], deco: ['tree', 'bush'] }
  };
  const texs = {};
  function groundTex(k) {
    if (texs[k]) return texs[k];
    const t = new THREE.TextureLoader().load('assets/ground/' + k + '.webp'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (texs[k] = t);
  }
  function skyTex(a, b) { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  P.KINDS = Object.keys(SET);
  P.build = function (kind0, tall) {
    const [kind, mode] = String(kind0 || 'park').split(':'), night = mode === 'night', S = SET[kind] || SET.park, sp = SPOT[tall ? 'T' : 'W'];
    let seed = 7; for (const ch of kind0) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const scene = new THREE.Scene(), ticks = [];
    scene.background = night ? skyTex('#2b2f6b', '#f59e7a') : skyTex(S.sky[0], S.sky[1]);
    scene.fog = new THREE.Fog(night ? '#7d6aa8' : S.sky[1], 40, 95);
    scene.add(new THREE.HemisphereLight(night ? '#9fa8ff' : '#ffffff', night ? '#5a4a6a' : '#cfe8b0', night ? 0.75 : 1.05));
    const sun = new THREE.DirectionalLight(night ? '#ffc89a' : '#fff4e0', night ? 1.3 : 2.4); sun.position.set(8, 18, 10); scene.add(sun); scene.add(sun.target);
    if (Engine.renderer && Engine.renderer.shadowMap.enabled) { sun.castShadow = true; const c = sun.shadow.camera; c.left = c.bottom = -22; c.right = c.top = 22; c.near = 1; c.far = 60; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; }
    const gt = groundTex(kind), gm = new THREE.MeshStandardMaterial({ map: gt, roughness: 0.9, color: night ? '#b8b0d8' : '#ffffff' }); gt.repeat.set(16, 16);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), gm); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    const add = (o, x, z, ry) => { if (!o) return; o.position.x = x; o.position.z = z; if (ry != null) o.rotation.y = ry; scene.add(o); o.traverse(c => { if (c.userData.tick) ticks.push(c.userData.tick); }); if (o.userData.tick && ticks.indexOf(o.userData.tick) < 0) ticks.push(o.userData.tick); return o; };
    const face = (x, z) => Math.atan2(-x, (tall ? 4 : 10) - z) * 0.6;   // หันหน้าเข้าหากล้องเล็กน้อย
    if (S.sea) add(water(160, 40), 0, tall ? -32 : -27);
    if (S.river) add(water(160, tall ? 4.5 : 4), 0, tall ? -11.5 : -6.6);
    ['B', 'BL', 'BR', 'FL', 'FR', 'L', 'R'].forEach(k => { const f = S[k]; if (f) add(f(rnd, night), sp[k][0], sp[k][1], face(sp[k][0], sp[k][1])); });
    sp.mid.forEach((p, i) => { const f = S.mid[i % S.mid.length]; add(f(rnd, night), p[0], p[1], face(p[0], p[1])); });
    // ของตกแต่งรอบ ๆ ไม่ทับทางเดิน
    const clear = (x, z) => tall ? (Math.abs(x) < 3.4 && z > -7.8 && z < 10.8) : (Math.abs(x) < 9.2 && z > -0.6 && z < 6.6);
    const busy = Object.values(sp).filter(v => typeof v[0] === 'number').concat(sp.mid);
    for (let i = 0, n = 0; i < 160 && n < (tall ? 18 : 26); i++) {
      const x = (rnd() - 0.5) * (tall ? 13 : 34), z = tall ? -16 + rnd() * 24 : -16 + rnd() * 20;   // ไม่วางใกล้กล้อง (ต้นไม้ใกล้กล้องดูเป็นใบเขียวยักษ์) if (clear(x, z) || busy.some(p => Math.hypot(p[0] - x, p[1] - z) < 2.6)) continue;
      const d = S.deco[n % S.deco.length], o = d === 'tree' ? tree(null, 0.8 + rnd() * 0.5) : d === 'palm' ? palm() : d === 'lolly' ? lolly(PAL[n % PAL.length]) : d === 'flowers' ? flowerBed(8, rnd) : bush(); if (d === 'lolly') o.scale.setScalar(0.6); add(o, x, z, rnd() * 6); n++;
    }
    if (S.lights || night) { const y = 3.2; if (!tall) [[-9, -1], [-3, -1.5], [3, -1.5], [9, -1]].reduce((a, b) => { add(bulbs(V(a[0], y, a[1]), V(b[0], y, b[1]), 12, 0.5, night), 0, 0); return b; });
      if (tall) [[-4, -6], [-4, 0], [-4, 6]].reduce((a, b) => { add(bulbs(V(a[0], y, a[1]), V(b[0], y, b[1]), 10, 0.5, night), 0, 0); return b; }); }
    if (S.flags) { if (tall) add(flags(V(-4.2, 3, -10), V(4.2, 3, -10), 12), 0, 0); else add(flags(V(-10, 3.4, -2.5), V(10, 3.4, -2.5), 18), 0, 0); }
    return { scene, kind: kind0, tick: (t) => ticks.forEach(f => f(t)) };
  };
  return P;
})();

/* ---- 70-game.js ---- */
/* ===== สนามเล่น 3D: สถานีรถไฟ ฮีโร่จิ๋ว เพื่อนตัวกลม หมา แมว
   รถไฟขนป้ายเข้ามา เด็กแตะป้าย 1 ครั้ง ฮีโร่วิ่งไปหา · บทเรียน 3 ขั้น: รู้จัก › ฝึกด้วยกัน › ทำเอง · จบแล้วทุกคนขึ้นรถไฟไปต่อ ไม่มีแพ้ ===== */
const Kid = (() => {
  const K = {};
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  /* 10 ธ.ค. 69 ผู้ใช้สั่ง: แยกสีคำตอบให้ชัด ครูใช้หน้าห้องให้นักเรียนตอบเป็นสี (แดง เหลือง ฟ้า) ทุกฉาก ทุกโหมด */
  const SLOT_C0 = ['#ff4d5e', '#ffc21a', '#2f9bff'], SLOT_SH = ['●', '▲', '■'], NEU_C = '#8b95ab';
  /* 10 ธ.ค. 69 ครูแจ้ง: ป้ายใต้ช่อง "● แดง ▲ เหลือง" ทำเด็กงงในบทเรื่องสี › ป้ายเหลือแค่รูปร่าง ไม่มีชื่อสีทุกบท · บทเรื่องสีทุกช่องสีกลางสีเดียว */
  let NEUT = false; const SLOT_COL = new Proxy(SLOT_C0, { get: (a, k) => (NEUT && /^\d+$/.test(k)) ? NEU_C : a[k] });
  const HOME = V3(-3.9, 0, 3.3), FRIEND = V3(4.7, 0, 3.0), CARD_Y = 2.5;
  let narrow = false; // จอตั้ง: ให้ฮีโร่ เพื่อน หมา แมว ยืนชิดกลางเข้ามา จะได้ไม่หลุดขอบจอ
  function stand() { narrow = Engine.W < Engine.H; HOME.set(narrow ? -2.1 : -3.9, 0, narrow ? 2.6 : 3.3); FRIEND.set(narrow ? 2.2 : 4.7, 0, narrow ? 2.4 : 3.0); }
  let w = null, cam = null, theme = '', hero = null, heroId = '', friend = null, friendId = '', friendY = 0;
  let loop = null, tweens = [], cards = [], pals = [], pv = new THREE.Vector3(), pr = new THREE.Vector3(), onTap = null, heroMove = null, friendHop = 0, riders = [], passT = 6;
  const imgs = {}; let curQ = null, atHome = true, phase = '', cardTop = 1e9, cardLeft = 1e9, cardBot = 0, cardMin = 0;
  K.cardMin = (y) => { cardMin = y; };   // ขอบบนต่ำสุดของการ์ด (ใต้ปุ่มฟังบนจอเตี้ย)
  K.cardTop = () => cardTop; K.cardBox = () => ({ top: cardTop, left: cardLeft, bottom: cardBot });
  K.loadImg = (key) => imgs[key] || (imgs[key] = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('โหลดภาพไม่ได้', key); res(null); }; im.src = 'assets/pic/' + key + '.webp'; }));

  /* ---------- ตัวช่วยเคลื่อนไหว ---------- */
  const ease = { out: t => 1 - Math.pow(1 - t, 3), back: t => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }, io: t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2 };
  const tween = (dur, fn, e) => new Promise(res => tweens.push({ t: 0, dur, fn, e: e || ease.out, res }));
  const wait = (ms) => new Promise(r => setTimeout(r, ms));

  function ensure(th, md) {
    if (w && th === theme) { Rail.build(w.scene, md, undefined, NEUT); return; }
    theme = th; cards.forEach(c => c.el.remove()); cards = []; pals = [];
    // 10 ธ.ค. 69 รอบ 2: ด่านเปลี่ยนโลกบ่อยขึ้น (โลกตามพาหนะ) › คืนหน่วยความจำโลกเก่า (เรขาคณิต+วัสดุ ไม่แตะ texture/env ที่แชร์)
    if (w) { const old = w.scene; if (hero) old.remove(hero.root); if (friend) old.remove(friend.root);
      old.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(x => x.dispose && x.dispose()); }); }
    w = World.arena(th, 11);
    // เอาเสาหินรอบลานออก (ขวางทางรถไฟ) เหลือลานโล่งเป็นลานสถานี
    w.scene.children.slice().forEach(c => { if (c.isGroup && c.userData.tick && c.children.length) { const b = new THREE.Box3().setFromObject(c); if (Math.max(Math.abs(b.min.x), Math.abs(b.max.x), Math.abs(b.min.z), Math.abs(b.max.z)) < 22) w.scene.remove(c); } });
    Rail.build(w.scene, md, { MATH: 'sky', IT: 'magic' }[th] || 'rail', NEUT);
    cam = new THREE.PerspectiveCamera(36, 1, 0.1, 1200);
    if (hero) w.scene.add(hero.root);
    friend = null; friendId = '';
    Engine.use(w.scene, cam); Vfx.attach(w.scene, cam);
  }
  function useWorld() { Engine.use(w.scene, cam); Vfx.attach(w.scene, cam); }
  function placeCam() {
    const asp = Engine.W / Math.max(1, Engine.H), fov = cam.fov * Math.PI / 180;
    if (dressOn && hero) { const hp = hero.root.position;   // ห้องแต่งตัว: ซูมเข้าตัวฮีโร่ จอนอนฮีโร่อยู่ซ้าย แผงร้านอยู่ขวา · จอตั้งฮีโร่อยู่บน แผงอยู่ล่าง
      if (asp >= 1) { const d = 3.9; cam.position.set(hp.x + 1.15, 1.75, hp.z + d); cam.lookAt(hp.x + 1.15, 1.05, hp.z); }
      else { const d = 6.6; cam.position.set(hp.x, 1.5, hp.z + d); cam.lookAt(hp.x, -0.85, hp.z); }   // จอตั้ง: เห็นทั้งตัวในครึ่งบน
      return; }
    if (atHome) { const dh = Math.max(7.4, 3.3 / (Math.tan(fov / 2) * asp)); cam.position.set(0, 1.5 + dh * 0.16, 5 + dh); cam.lookAt(0, asp < 0.8 ? 0.35 : -0.35, 5); return; } // หน้าบ้าน: ฮีโร่อยู่ครึ่งบนของจอ เมนูอยู่ครึ่งล่าง
    // ระหว่างเล่น: จอนอนเห็นทั้งขบวนและปากอุโมงค์ จอตั้งเห็นเฉพาะตู้ที่มีป้าย
    const half = asp < 1 ? 4.3 : 7.3, d = Math.max(11.5, half / (Math.tan(fov / 2) * asp));
    cam.position.set(0, 2.2 + d * 0.3, 2 + d * 0.92); cam.lookAt(0, 1.8, 0);
  }
  function start() {
    if (loop) return;
    loop = (dt, raw) => {
      if (mapOn) return mapTick(dt, raw);
      if (yardOn && yw && Engine.scene() === yw.scene) return yardTick(dt, raw);
      if (dressOn && hero) hero.root.rotation.y = Math.sin(Engine.clock.t * 0.7) * 0.75;
      if (!w) return;
      const t = Engine.clock.t;
      placeCam();
      Rail.update(dt, raw, t);
      if (atHome) { passT -= raw; if (passT <= 0 && !Rail.busy()) { passT = 16; Rail.pass(); } }
      hero && hero.update(dt); friend && friend.update(dt); pals.forEach(p => p.update(dt));
      w.tick(t); Vfx.update(dt, raw);
      for (let i = tweens.length - 1; i >= 0; i--) { const tw = tweens[i]; tw.t += raw; const k = Math.min(1, tw.t / tw.dur); tw.fn(tw.e(k), k); if (k >= 1) { tweens.splice(i, 1); tw.res(); } }
      cardTop = 1e9; cardLeft = 1e9; cardBot = 0;
      cards.forEach((c, i) => {
        if (!c.vis) { if (c.shown) { c.el.style.display = 'none'; c.shown = false; } return; }
        // ป้ายเป็นปุ่ม HTML วางทับตำแหน่งเหนือตู้รถไฟ: ตัวหนังสือและภาพคมชัดทุกระดับกราฟิก และแตะง่าย
        const x = Rail.wagonX(i), y = Rail.cardY(i) + Math.sin(t * 2 + i * 1.3) * 0.05;
        pv.set(x, y, Rail.ZT).project(cam); const cx = (pv.x * 0.5 + 0.5) * Engine.W, cy0 = (-pv.y * 0.5 + 0.5) * Engine.H;
        pv.set(x, y, Rail.ZT).add(pr.set(1.16, 0, 0).applyQuaternion(cam.quaternion)).project(cam); const wd = Math.max(40, Math.abs((pv.x * 0.5 + 0.5) * Engine.W - cx) * 2);
        if (!c.shown) { c.el.style.display = ''; c.shown = true; }
        const cy = Math.max(cy0, cardMin + wd / 2);
        cardTop = Math.min(cardTop, cy - wd / 2); cardLeft = Math.min(cardLeft, cx - wd / 2); cardBot = Math.max(cardBot, cy + wd / 2);
        c.el.style.setProperty('--w', wd.toFixed(1) + 'px'); c.el.style.transform = `translate(${(cx - wd / 2).toFixed(1)}px, ${(cy - wd / 2).toFixed(1)}px)`;
      });
      if (heroMove) { const m = heroMove, p = hero.root.position, dx = m.to.x - p.x, dz = m.to.z - p.z, d = Math.hypot(dx, dz), st = m.speed * dt;
        if (d <= st || d < 0.02) { p.x = m.to.x; p.z = m.to.z; heroMove = null; hero.play('Idle_Loop', { loop: true, fade: 0.2 }); m.res(); }
        else { p.x += dx / d * st; p.z += dz / d * st; hero.root.rotation.y = Math.atan2(dx, dz); } }
      if (ball && ballState === 'hold' && hero) { const h = hand(); ball.visible = true; ball.scale.setScalar(1); ball.position.set(h.x, h.y + Math.sin(t * 3) * 0.1, h.z); ball.rotation.y += raw * 1.6; }
      else if (ball && ballState === 'hide') ball.visible = false;
      riders.forEach(r => { r.obj.position.x = Rail.wagonX(r.i); r.obj.position.z = Rail.ZT; if (r.fr) friendY = Rail.top(r.i); else r.obj.position.y = Rail.top(r.i); });
      if (orb) { orb.visible = orbOn && !!hero; if (orb.visible) { const h = hand(); orb.position.set(h.x, h.y + 0.25 + Math.sin(t * 4) * 0.06, h.z); orb.scale.setScalar(0.85 + Math.sin(t * 7) * 0.12); orb.rotation.y += raw * 3; } }
      if (friend) { friendHop = Math.max(0, friendHop - raw); friend.root.position.y = friendY + (friend.def.fly ? 0.25 + Math.sin(t * 2.2) * 0.12 : 0) + Math.abs(Math.sin(friendHop * 9)) * 0.55 * Math.min(1, friendHop * 2); }
      // หมาวิ่งตามฮีโร่ แมวอยู่ข้างเพื่อน (หน้าบ้าน: อยู่สองข้างฮีโร่)
      if (hero) { const hp = hero.root.position; if (narrow && !atHome) Rail.petTo('dog', hp.x - 0.5, hp.z + 1.5); else Rail.petTo('dog', hp.x - 1.05, hp.z + 0.55); if (atHome || !friend) Rail.petTo('cat', hp.x + 1.05, hp.z + 0.6); else if (narrow) Rail.petTo('cat', FRIEND.x + 0.4, FRIEND.z + 1.6); else Rail.petTo('cat', FRIEND.x + 1.2, FRIEND.z + 0.5); }
    };
    Engine.loops.add(loop);
  }

  /* ---------- ฮีโร่ ---------- */
  /* ฮีโร่: id = รหัสเซ็ต หรือ look ที่ผสมชิ้นส่วนเอง (ห้องแต่งตัว 10 ธ.ค. 69) */
  const hkey = (h) => typeof h === 'string' ? h : JSON.stringify(h);
  K.setHero = async function (id) {
    const look = typeof id === 'object' ? Models.normLook(Object.assign({ dye: {} }, id)) : Models.fullSet(id);
    await Models.need(Models.lookIds(look));
    const nh = Models.buildHero(look, {}); try { Straps.fix(nh); } catch (e) { console.warn('straps', e); }
    nh.weaponMeshes.forEach(m => { m.visible = false; }); // เกมนี้ไม่มีการต่อสู้ ฮีโร่ไม่ถืออาวุธ
    if (hero) { nh.root.position.copy(hero.root.position); nh.root.rotation.y = hero.root.rotation.y; w && w.scene.remove(hero.root); hero.dispose(); }
    hero = nh; heroId = hkey(id); w && w.scene.add(hero.root);
    hero.play('Idle_Loop', { loop: true });
    return hero;
  };
  const face = (obj, to) => { obj.root.rotation.y = Math.atan2(to.x - obj.root.position.x, to.z - obj.root.position.z); };
  const run = (to, speed) => new Promise(res => { if (heroMove) heroMove.res(); hero.play('Jog_Fwd_Loop', { loop: true, fade: 0.12, speed: 1.15 }); heroMove = { to, speed: speed || 7, res }; });
  const pose = async (name, ms) => { hero.play(name, { restart: true, fade: 0.12 }); await wait(ms || Models.clipDur(name) * 900); hero.play('Idle_Loop', { loop: true, fade: 0.25 }); };
  const front = (i) => V3(Rail.wagonX(i), 0, 1.3);

  /* ---------- ลูกบอลดาว: ขว้างไปจับคำตอบ (ลายของเกมเราเอง ฟ้า เหลือง ชมพู มีดาว) ---------- */
  let ball = null, ballState = 'hide', ballT = 0;
  function ballTex() {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d');
    g.fillStyle = '#38b6ff'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ff7aa8'; g.fillRect(0, 84, 256, 44); g.fillStyle = '#ffffff'; g.fillRect(0, 76, 256, 10);
    g.fillStyle = '#ffd34f';
    for (let k = 0; k < 4; k++) { const cx = 32 + k * 64, cy = 40; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill(); }
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; return t;
  }
  function ensureBall() {
    if (ball && ball.parent === w.scene) return;
    ball = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), new THREE.MeshStandardMaterial({ map: ballTex(), roughness: 0.35 })); ball.castShadow = true; ball.visible = false; w.scene.add(ball);
  }
  const hand = () => V3(hero.root.position.x + 0.55, 0.95, hero.root.position.z + 0.35);
  /* ขว้างบอลจากมือฮีโร่ไปหาป้ายบนตู้ i (วิถีโค้ง) */
  async function throwBall(i) {
    ensureBall(); const a = hand(), b = V3(Rail.wagonX(i), Rail.cardY(i), Rail.ZT + 0.3);
    face(hero, V3(b.x, 0, Rail.ZT)); hero.play('OverhandThrow', { restart: true, fade: 0.08, speed: 1.5 }); setTimeout(() => hero && hero.play('Idle_Loop', { loop: true, fade: 0.25 }), 700);
    ballState = 'fly'; ball.visible = true; ball.scale.setScalar(1); Sfx.play('dodge');
    await tween(0.5, (k, u) => { ball.position.set(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u + Math.sin(u * Math.PI) * 2.2, a.z + (b.z - a.z) * u); ball.rotation.x -= 0.4; ball.rotation.z += 0.15; }, t => t);
    Vfx.burst(b.clone(), { n: 10, color: '#ffffff', speed: 4, up: true });
  }
  /* จับได้: ป้ายถูกดูดเข้าบอล บอลตกลงบนตู้ โยก 3 ที แล้วแตกเป็นดาว */
  async function catchBall(i, c) {
    c.el.classList.add('caught'); const x = Rail.wagonX(i), y0 = ball.position.y, y1 = Rail.top(i) + 0.36;
    await tween(0.45, (k, u) => { ball.position.y = y0 + (y1 - y0) * u * u + Math.sin(u * Math.PI) * 0.25; ball.scale.setScalar(1 + Math.sin(u * Math.PI) * 0.5); }, t => t);
    ball.rotation.set(0, 0, 0);
    for (let n = 0; n < 3; n++) { Sfx.play('click'); await tween(0.26, (k, u) => { ball.rotation.z = Math.sin(u * Math.PI * 2) * 0.5; ball.position.x = x + Math.sin(u * Math.PI * 2) * 0.12; }, t => t); await wait(110); }
    ball.visible = false; ballState = 'hide'; confetti(V3(x, y1 + 0.4, Rail.ZT + 0.3)); c.el.classList.remove('caught'); c.el.classList.add('win');
  }
  /* จับไม่ได้: บอลเด้งกลับมาที่มือ */
  async function bounceBall() {
    const a = ball.position.clone(), b = hand();
    await tween(0.5, (k, u) => { ball.position.set(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u + Math.sin(u * Math.PI) * 1.2, a.z + (b.z - a.z) * u); ball.rotation.x += 0.3; }, t => t);
    ballState = 'hold';
  }
  // ปัดนิ้วขึ้นจากครึ่งล่างของจอ = ขว้างไปทางป้ายที่ใกล้จุดปล่อยนิ้วที่สุด (แตะป้ายตรง ๆ ก็ขว้างเหมือนกัน)
  let sw = null;
  addEventListener('pointerdown', (e) => { sw = ((ballState === 'hold' || orbOn) && onTap && e.target && e.target.id === 'gl') ? { x: e.clientX, y: e.clientY } : null; }, true);
  addEventListener('pointerup', (e) => {
    if (!sw || !onTap || (ballState !== 'hold' && !orbOn)) { sw = null; return; } const dy = e.clientY - sw.y, dx = e.clientX - sw.x; sw = null;
    if (dy > -36) return;
    const aimX = e.clientX + dx * 0.6; let best = -1, bd = 1e9;
    cards.forEach((c, i) => { if (!c.vis || c.dead) return; const r = c.el.getBoundingClientRect(), d = Math.abs((r.left + r.right) / 2 - aimX); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) onTap(best);
  }, true);

  /* ---------- เวทมนตร์: ลูกแก้วแสงในมือ ยิงเป็นดาวตกพร้อมหางแสงไปที่ป้าย ---------- */
  let orb = null, orbOn = false;
  const MCOL = { MATH: '#ff7aa8', DT: '#ffc21a', IT: '#38e8ff', CS: '#a77bff' };
  function ensureOrb() {
    if (orb && orb.parent === w.scene) return;
    const c = MCOL[theme] || '#38e8ff';
    orb = new THREE.Group(); const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.4), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
    orb.add(core); orb.add(glow); orb.visible = false; w.scene.add(orb);
  }
  const cardPos = (i) => V3(Rail.wagonX(i), Rail.cardY(i), Rail.ZT + 0.3);
  /* ยิงเวทไปที่จุด to (ได้ทั้งป้ายบนพาหนะและฟองสบู่ในมินิเกม) คืนเมื่อโดน */
  K.cast = function (to, good) {
    const c = MCOL[theme] || '#38e8ff', h = hand(); face(hero, V3(to.x, 0, to.z));
    hero.play('OverhandThrow', { restart: true, fade: 0.08, speed: 1.5 }); setTimeout(() => hero && hero.play('Idle_Loop', { loop: true, fade: 0.25 }), 800);
    Sfx.play('dodge'); orbOn = false;
    return new Promise(res => {
      let done = false; const fin = (p) => { if (done) return; done = true;
        if (good !== false) { Vfx.ring(V3(to.x, to.y - 1.2, to.z), { color: c, radius: 2.2, dur: 0.6, y: to.y - 1.1 }); Vfx.burst(to.clone(), { n: 26, color: '#ffffff', speed: 6, up: true }); Vfx.burst(to.clone(), { n: 18, color: c, speed: 4.5, up: true }); }
        else Vfx.burst(to.clone(), { n: 10, color: '#c9cbd6', speed: 2.5, up: true });
        res(p); };
      setTimeout(() => {
        const from = V3(h.x, h.y + 0.3, h.z);
        Vfx.shoot({ from, to, kind: 'orb', color: c, size: 0.22, speed: 15, trail: true, trailW: 0.3, trailN: 18, homing: 6, hitR: 0.7, maxT: 1.6, onHit: fin });
        setTimeout(() => fin(to), 1400);
      }, 260);
    });
  };
  /* การ์ดคำตอบใบใหญ่: ป้ายที่ตอบถูกขยายจากตำแหน่งเดิมมากลางจอ มีแสงวิ้ง ค้างให้เห็นชัดระหว่างเสียงพูด แล้วลอยหายไปที่แถบดาว
     kind = 'catch' (จับด้วยบอล) | 'magic' (ยิงเวท) */
  K.bigCard = function (f, set, fromEl, kind, hold) {
    const el = document.createElement('div'); el.className = 'kh-bigcard ' + (kind || 'magic');
    el.innerHTML = `<div class="bc"><div class="shine"></div><span class="kf${f.g != null && (f.img || f.cnt) ? ' mix' : ''}">${K.faceHTML(f, set)}</span>${kind === 'catch' ? '<div class="rib">จับได้แล้ว!</div>' : '<div class="rib">ถูกต้อง!</div>'}<div class="spk">${'<i></i>'.repeat(8)}</div></div>`;
    document.body.appendChild(el); const bc = el.querySelector('.bc');
    if (fromEl) { const a = fromEl.getBoundingClientRect(), b = bc.getBoundingClientRect(); if (a.width && b.width) bc.animate([{ transform: `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${a.width / b.width})`, opacity: 0.6 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,1.4,.4,1)' }); }
    Sfx.play('win');
    return Promise.all([hold, wait(1300)]).then(() => wait(80)).then(() => new Promise(r => { const an = bc.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-45vh) scale(.2)', opacity: 0 }], { duration: 420, easing: 'ease-in' }); el.classList.add('out'); an.onfinish = () => { el.remove(); r(); }; setTimeout(() => { el.remove(); r(); }, 700); }));
  };
  const ANIMAL = new Set(['bee', 'duck', 'fish', 'buffalo', 'chicken', 'crab', 'crow', 'elephant', 'horse', 'monkey', 'mouse', 'owl', 'snake', 'tiger', 'turtle', 'bird', 'cat', 'dog', 'goat', 'lion', 'pig', 'rabbit', 'zebra', 'cow', 'donkey', 'sheep']);
  /* ใช้บอลจับเฉพาะข้อที่ตัวเลือกทุกใบเป็นภาพสัตว์ ข้ออื่นใช้เวทมนตร์ */
  K.isAnimalQ = (q) => q.opts.every(o => o.img && o.g == null && !o.cnt && ANIMAL.has(o.img));

  /* ---------- เพื่อน ---------- */
  async function setFriend(id) {
    if (!(friend && friendId === id)) {
      const m = await Friends.make(id);
      if (friend) w.scene.remove(friend.root);
      friend = m; friendId = id;
    }
    w.scene.add(friend.root); friendY = 0; friend.root.position.copy(FRIEND); face(friend, V3(0, 0, 12)); friend.play('idle', { loop: true });
    return friend;
  }
  const cheer = () => { friendHop = 1.3; Rail.petsJump(); friend && friend.play(friend.def.clips.dance ? 'dance' : friend.def.clips.jump ? 'jump' : 'idle', { loop: !!friend.def.clips.dance, restart: true }); setTimeout(() => friend && friend.play('idle', { loop: true, fade: 0.3 }), 1300); };

  /* ---------- ป้ายบนตู้รถไฟ ---------- */
  function layer() { let l = document.getElementById('kc-layer'); if (!l) { l = document.createElement('div'); l.id = 'kc-layer'; document.body.insertBefore(l, document.getElementById('ui')); } return l; }
  function makeCard(i) {
    const el = document.createElement('button'); el.className = 'kc'; el.style.display = 'none'; el.style.setProperty('--c', SLOT_COL[i]); el.dataset.s = i % 3; if (NEUT) el.classList.add('neu'); el.innerHTML = '<span class="in"></span><i class="cname" aria-label="ช่อง ' + (i + 1) + '">' + '</i>';
    el.addEventListener('click', () => onTap && onTap(i)); layer().appendChild(el);
    const c = { el, vis: false, shown: false, i, _dead: false, _pulse: false };
    Object.defineProperty(c, 'dead', { get: () => c._dead, set: (v) => { c._dead = v; el.classList.toggle('dead', v); el.disabled = v; } });
    Object.defineProperty(c, 'pulse', { get: () => c._pulse, set: (v) => { c._pulse = v; el.classList.toggle('pulse', v); } });
    return c;
  }
  /* หน้าป้าย: f = { g ตัวหนังสือ, img ภาพ, cnt {n, obj} ของให้นับ, sub ตัวเล็กกำกับ } ใช้ได้ทั้งป้ายสอนและป้ายคำตอบ */
  K.partsHTML = (parts) => parts.map(p => `<span class="p${p[1]}">${Vfx.esc(p[0])}</span>`).join('');
  K.senHTML = (t) => String(t).split(' ').map(w => `<span class="kw" data-w="${Vfx.esc(w)}">${Vfx.esc(w)}</span>`).join(' ');
  /* ไฮไลต์คำตามเสียง: คำที่กำลังอ่านเด้งและเปลี่ยนสี (เด็กจับคู่เสียงกับตัวหนังสือ) · scope = กล่องข้อความที่กำลังอ่าน */
  let kScope = null;
  K.scope = (el) => { kScope = el || null; };
  Voice.hook = (k) => {
    document.querySelectorAll('.kw.hot, .kw.lit').forEach(x => x.classList.remove('hot', 'lit'));
    const root = kScope && kScope.isConnected ? kScope : null; if (!root) return;
    const ws = [...root.querySelectorAll('.kw')];
    if (k === '@start' || k === null) { ws.forEach(x => x.classList.remove('done')); return; }
    if (k.indexOf('read/w_') === 0) { const w = k.slice(7), el = ws.find(x => x.dataset.w === w && !x.classList.contains('done')) || ws.find(x => x.dataset.w === w); if (el) el.classList.add('hot', 'done'); }
    else if (/^read\/(sen_|st_)/.test(k)) ws.forEach(x => { x.classList.remove('done'); x.classList.add('lit'); });
    else if (k.indexOf('read/sp_') === 0) root.querySelectorAll('.pc, .pv, .pt, .pf').forEach(x => x.classList.add('lit'));
  };
  /* 10 ธ.ค. 69 รอบ 2 ค่าประจำหลัก: แผ่นร้อย (ตาราง 10×10) แท่งสิบ (10 ช่อง) ก้อนหน่วย วาดด้วย CSS (เป็นของ ไม่ใช่ตัวละคร) */
  K.pvHTML = (pv) => { const [h, t, o] = pv, rep = (n, c) => Array.from({ length: n }, () => `<i class="${c}"></i>`).join('');
    return `<span class="pvb${h + t + o > 14 ? ' many' : ''}">${h ? `<span class="pvg ph">${rep(h, 'pvh')}</span>` : ''}${t ? `<span class="pvg pt">${rep(t, 'pvt')}</span>` : ''}${o ? `<span class="pvg po">${rep(o, 'pvo')}</span>` : ''}</span>`; };
  /* ตั้งบวก/ลบแนวตั้ง: show = เฉลยพร้อมตัวทด/ตัวยืม (ตอนครูสอน) · ไม่ show = แถวคำตอบเป็น ? */
  K.colHTML = (f) => { const [a, op, b] = f.col, c = f.res != null ? f.res : (op === '+' ? a + b : a - b), at = Math.floor(a / 10), ao = a % 10, bt = Math.floor(b / 10), bo = b % 10;
    const carry = op === '+' ? ao + bo >= 10 : ao < bo, sh = !!f.show;
    const top = sh && carry ? (op === '+' ? `<i class="cy">1</i><i></i>` : `<i class="cy">${at - 1}</i><i class="cy">1${ao}</i>`) : '<i></i><i></i>';
    const aT = sh && carry && op === '-' ? `<s>${at}</s>` : at, aO = sh && carry && op === '-' ? `<s>${ao}</s>` : ao;
    const r = sh ? `<b>${c >= 10 ? Math.floor(c / 10) : ''}</b><b>${c % 10}</b>` : f.res != null && !f.q ? `<b>${c >= 10 ? Math.floor(c / 10) : ''}</b><b>${c % 10}</b>` : '<b class="qm">?</b><b class="qm">?</b>';
    return `<span class="colb"><span class="cr cr0"><i></i>${top}</span><span class="cr"><i></i><b>${aT}</b><b>${aO}</b></span><span class="cr"><i class="op">${op === '+' ? '+' : '−'}</i><b>${bt}</b><b>${bo}</b></span><span class="cr ans"><i></i>${r}</span><span class="lbl"><i>สิบ</i><i>หน่วย</i></span></span>`; };
  K.faceHTML = function (f, set) {
    const mix = !!(f.img || f.cnt || f.pv); let h = '';
    if (f.col) return K.colHTML(f);
    if (f.mix) { const im = (x) => `<img alt="" draggable="false" src="assets/pic/${set}/${x}.webp">`; return `<span class="mixb">${im(f.mix[0])}<b>+</b>${im(f.mix[1])}${f.mix[2] ? `<b>=</b>${im(f.mix[2])}` : ''}</span>`; }   // ผสมสี
    if (f.g != null) { const t = String(f.g), n = t.length; h += `<b class="l${n <= 1 ? 1 : n === 2 ? 2 : n === 3 ? 3 : n <= 5 ? 4 : 5}${mix ? ' tag' : ''}${f.sen || f.names ? ' sen' : ''}">${f.parts ? K.partsHTML(f.parts) : f.sen || f.names ? K.senHTML(t) : Vfx.esc(t)}</b>`; }
    if (f.sub) h += `<i class="sub">${Vfx.esc(f.sub)}</i>`;
    if (f.img) h += `<img class="pi${String(f.img).indexOf('sc_') === 0 ? ' sc' : ''}" alt="" draggable="false" src="assets/pic/${set}/${f.img}.webp">`;
    if (f.pv) h += K.pvHTML(f.pv);
    if (f.cnt) h += `<span class="cn${f.cnt.n > 5 ? ' many' : ''}">${Array.from({ length: f.cnt.n }, () => `<img alt="" draggable="false" src="assets/pic/${set}/${f.cnt.obj}.webp">`).join('')}</span>`;
    return h;
  };
  function drawFace(c, f, set) {
    c.el.className = 'kc' + (f.g != null && (f.img || f.cnt) ? ' mix' : '') + (NEUT ? ' neu' : ''); c.el.style.setProperty('--c', SLOT_COL[cards.indexOf(c)]); c.el.disabled = false; c._dead = false; c._pulse = false;
    c.el.firstChild.innerHTML = K.faceHTML(f, set);
    c.el.setAttribute('aria-label', f.g != null ? String(f.g) : 'ภาพตัวเลือก ' + (c.i + 1));
  }
  /* รถไฟขนป้ายชุดใหม่เข้าสถานี */
  async function showCards(faces, set) {
    while (cards.length < 3) cards.push(makeCard(cards.length));
    await Promise.all(faces.map(f => f.img ? K.loadImg(set + '/' + f.img) : null));
    cards.forEach((c, i) => { c.vis = i < faces.length; if (c.vis) drawFace(c, faces[i], set); });
    await Rail.arrive(faces.length);
  }
  /* รถไฟออกจากสถานี ป้ายไปกับรถ */
  /* สีช่องตามบท (บทเรื่องสีใช้สีกลาง) + ซ่อนทุกการ์ดทันที (กดกลับจากด่านแล้วการ์ดเคยค้างบนแผนที่) */
  function tint() { cards.forEach((c, i) => { c.el.style.setProperty('--c', SLOT_COL[i]); c.el.classList.toggle('neu', NEUT); }); document.body.classList.toggle('kh-neu', NEUT); }
  function hideAll() { cards.forEach(c => { c.vis = false; c.shown = false; c.el.style.display = 'none'; c.el.classList.remove('ok', 'no', 'dead'); }); curQ = null; onTap = null; }
  K.hideAll = hideAll; K.leave = () => { hideAll(); mapOff(); };
  async function hideCards() { await Rail.depart(); cards.forEach(c => { c.vis = false; }); }
  const confetti = (pos) => { ['#ff7aa8', '#ffc21a', '#38b6ff', '#6ddc7a'].forEach((c, i) => Vfx.burst(pos.clone().add(V3(0, 0.3 * i, 0)), { n: 14, color: c, speed: 5.5, up: true })); };
  function reset() { ballState = 'hide'; orbOn = false; onTap = null; heroMove = null; tweens.length = 0; riders = []; friendY = 0; Rail.clear(); cards.forEach(c => { c.vis = false; }); pals.forEach(p => w.scene.remove(p.root)); pals = []; }

  /* ห้องแต่งตัว: กล้องซูมที่ฮีโร่ ฮีโร่หมุนตัวช้า ๆ ให้เห็นชุดรอบตัว เพื่อน ๆ หลบไปก่อน */
  let dressOn = false;
  K.dress = function (on) {
    dressOn = !!on; pals.forEach(p => { p.root.visible = !on; });
    if (hero) { hero.root.rotation.y = 0; hero.play('Idle_Loop', { loop: true, fade: 0.2 }); }
  };
  K.tryOn = async function (look, cheerUp) {
    const my = (K._try = (K._try || 0) + 1); await Models.need(Models.lookIds(Models.normLook(Object.assign({ dye: {} }, look))));
    if (my !== K._try) return; await K.setHero(look); if (dressOn) hero.root.rotation.y = 0;
    if (cheerUp) { cheer(); pose('Jump', 800); } else pose('Jump', 800);
  };
  /* ---------- หน้าบ้าน: ฮีโร่กับเพื่อนที่ช่วยมาแล้ว รถไฟวิ่งผ่านด้านหลังเป็นระยะ ---------- */
  K.home = async function (o) {
    atHome = true; phase = ''; passT = 5;
    NEUT = false; hideAll(); mapOff(); ensure(o.theme || 'CS', 'rail'); useWorld(); start(); reset();
    if (friend) { w.scene.remove(friend.root); friend = null; friendId = ''; }
    if (!hero || heroId !== hkey(o.hero)) await K.setHero(o.hero);
    w.scene.add(hero.root); hero.root.position.set(0, 0, 5); hero.root.scale.setScalar(1); hero.root.rotation.y = 0; hero.play('Idle_Loop', { loop: true });
    const ids = (o.friends || []).slice(-4), PX = [-2.5, 2.5, -3.9, 3.9];
    for (let i = 0; i < ids.length; i++) {
      const m = await Friends.make(ids[i]);
      m.root.position.set(PX[i], m.def.fly ? 0.25 : 0, i < 2 ? 4.2 : 3.6); m.root.rotation.y = -PX[i] * 0.1; w.scene.add(m.root); pals.push(m);
    }
  };
  K.wave = () => hero && pose('Jump', 900);

  /* 10 ธ.ค. 69 ผู้ใช้สั่ง: เล่นเร็วขึ้น ไม่ต้องทวนคำสั่งทุกข้อ › คำสั่งแบบเดียวกันพูดแค่ครั้งแรกของบท ข้อต่อไปพูดเฉพาะคำ/เสียงโจทย์ (ปุ่มหูยังฟังคำสั่งเต็มได้) */
  let saidIns = new Set();
  const isIns = (q) => typeof q.ask[0] === 'string' && Object.values(KH_DATA[q.set].say).includes(q.ask[0]);
  const askNow = (q) => { if (!isIns(q)) return q.ask; if (!saidIns.has(q.ask[0])) { saidIns.add(q.ask[0]); return q.ask; } return q.ask.slice(2); };
  /* ถาม 1 ข้อ: scaffold = ขั้นฝึกด้วยกัน (ป้ายที่ถูกเต้นใบ้ให้เองหลังรอสักครู่) */
  // 10 ธ.ค. 69 ครูสั่ง: ห้ามใบ้ด้วยการให้การ์ดคำตอบเต้น/อ่านคำตอบให้ฟัง › ชี้ไปที่โจทย์แทน
  const lookStim = () => { const s = document.querySelector('.kh-stim'); if (!s) return; s.classList.remove('look'); void s.offsetWidth; s.classList.add('look'); };
  const nudge = (q, say) => { if (q.read) { lookStim(); say([KH_DATA.read.say.p_read_again]); } else if (q.ask && q.ask.length) say(q.ask); };
  async function ask(q, scaffold, st) {
    curQ = q; st.ui.stim(q); K.scope(document.querySelector('.kh-stim')); face(hero, V3(0, 0, 12));
    await showCards(q.opts, q.set); if (!st.alive()) return false;
    await Voice.idle(); if (!st.alive()) return false;   // เสียงเฉลย/ชมของข้อก่อนต้องจบก่อน ไม่ตัดกลางคำ
    let askP; { const a = askNow(q); askP = a.length ? st.say(a) : Promise.resolve(); } const useBall = K.isAnimalQ(q); if (useBall) { ensureBall(); ballState = 'hold'; } else { ensureOrb(); orbOn = true; }
    // ใบ้ซ้ำนับ 7 วิหลังพูดโจทย์จบ (เดิมนับตั้งแต่ขึ้นการ์ด เลยพูดทับโจทย์ที่ยาว) · แตะการ์ดแล้วยกเลิกทันที
    let hintT = 0, hintOff = false; if (scaffold) askP.then(() => { if (!hintOff) hintT = setTimeout(() => { if (st.alive() && curQ === q && onTap && !hintOff) nudge(q, st.say); }, 7000); });
    const ok = await new Promise(resolve => {
      let busy = false, wrong = 0;
      K.replay = () => { if (!busy && st.alive()) st.say(q.ask); };
      onTap = async (i) => {
        if (busy || !st.alive()) return; const c = cards[i]; if (!c || c.dead) return;
        busy = true; hintOff = true; clearTimeout(hintT); Voice.stop();
        if (useBall) await throwBall(i); else await K.cast(cardPos(i), i === q.ok);
        if (!st.alive()) return resolve(false);
        const S = KH_DATA[q.set].say;
        if (i === q.ok) {
          onTap = null; clearTimeout(hintT); Sfx.play('right'); st.star();
          if (q.doneStim) { st.ui.stim({ set: q.set, stim: q.doneStim }); K.scope(document.querySelector('.kh-stim')); }   // ตัวอักษรเข้าไปเติมช่อง ได้คำเต็ม
          cards.forEach(x => { x.pulse = false; if (x !== c && x.vis) x.el.classList.add('fade'); });
          let said;
          if (useBall) { await catchBall(i, c); if (!st.alive()) return resolve(false); }
          else { c.el.classList.add('win'); confetti(cardPos(i)); }
          said = st.say([].concat(q.okSay, 150, S.praise[Math.floor(Math.random() * S.praise.length)]));
          cheer(); pose('Jump', 800);
          // 10 ธ.ค. 69 เร็วขึ้น: การ์ดใหญ่ค้างไม่เกิน 2.3 วิ (เสียงชมพูดต่อได้) และรถไฟ/บอลลูนออกไปหลังการ์ดใหญ่ระหว่างนั้นเลย
          const bc = K.bigCard(q.bigFace || q.opts[i], q.set, c.el, useBall ? 'catch' : 'magic', Promise.race([said, wait(2300)]));
          q._gone = wait(400).then(() => st.alive() && Promise.all([hideCards(), run(HOME)]));
          await bc; resolve(true);
        } else {
          wrong++; st.wrong(scaffold); c.el.classList.add('shake'); c.dead = true; Sfx.play('dodge');
          const said = st.say([S.wrong[Math.floor(Math.random() * 3)]]); if (useBall) await bounceBall(); await said; if (!st.alive()) return resolve(false); if (!useBall) orbOn = true;
          face(hero, V3(0, 0, 12));
          if (q.read) lookStim();   // ใบ้: ชี้ที่โจทย์ ไม่ชี้คำตอบ
          if (st.alive()) st.say(q.hint);
          q._hinted = (q._hinted || 0) + 1; busy = false;
        }
      };
    });
    clearTimeout(hintT); ballState = 'hide'; orbOn = false;
    if (!ok || !st.alive()) return false;
    await (q._gone || Promise.all([hideCards(), run(HOME)])); q._gone = null;
    return st.alive();
  }

  /* ---------- เล่น 1 บทเรียน: o = { lesson, ui: { stim, star, phase }, say, theme, hero, friend } ---------- */
  K.play = async function (o) {
    const L = o.lesson, ui = o.ui, say = o.say; let stars = 0, wrongAll = 0, wrongSolo = 0, alive = true; saidIns = new Set();
    K.stop = () => { alive = false; onTap = null; Voice.stop(); };
    const st = { ui, say, alive: () => alive, star: () => { stars++; ui.star(stars); }, wrong: (sc) => { wrongAll++; if (!sc) wrongSolo++; } };
    NEUT = !!L.neutral; tint(); mapOff(); atHome = false; ensure(o.carrier ? Rail.WORLD[o.carrier] || o.theme : o.theme, o.carrier); useWorld(); start(); reset(); stand();
    if (!hero || heroId !== hkey(o.hero)) await K.setHero(o.hero);
    w.scene.add(hero.root); hero.root.position.copy(HOME); hero.root.scale.setScalar(1.3); face(hero, V3(0, 0, 12)); hero.play('Idle_Loop', { loop: true });
    await setFriend(o.friend);
    if (!alive) return null;

    /* ขั้น 1 รู้จัก: รถไฟขนของใหม่ 3 อย่างมาให้ดู แตะตู้ไหน ได้ฟังเรื่องนั้น ต้องฟังครบทุกตู้ (โหมดฝึกตอบข้ามขั้นนี้) */
    if (o.mode !== 'practice') {
    phase = 'learn'; curQ = null; ui.phase(0); ui.stim(null);
    await showCards(L.teach.map(t => t.face), L.set); if (!alive) return null;
    say(L.intro);
    await new Promise(resolve => {
      const seen = L.teach.map(() => false); let busy = false;
      const next = () => { const i = seen.indexOf(false); cards.forEach((c, j) => { c.pulse = j === i; }); };
      next();
      K.replay = () => { if (!busy && alive) say(L.intro); };
      K.seen = () => seen.slice();
      onTap = async (i) => {
        if (busy || !alive || !L.teach[i]) return; busy = true; const c = cards[i];
        Voice.stop(); Sfx.play('click'); cards.forEach(x => { x.pulse = false; }); c.el.classList.add('big');
        run(front(i)).then(() => alive && face(hero, V3(Rail.wagonX(i), 0, -3)));
        K.scope(c.el); await say(L.teach[i].say); K.scope(null); if (!alive) return resolve();
        c.el.classList.remove('big');
        if (!seen[i]) { seen[i] = true; c.el.classList.add('seen'); st.star(); Sfx.play('right'); Rail.petsJump(); }
        busy = false;
        if (seen.every(Boolean)) { onTap = null; setTimeout(resolve, 450); } else next();
      };
    });
    if (!alive) return null;
    cheer(); await Promise.all([hideCards(), run(HOME)]); if (!alive) return null;
    }

    /* ขั้น 2 ฝึกด้วยกัน (มีตัวช่วย) แล้วขั้น 3 ทำเอง */
    phase = 'guided'; ui.phase(1);
    for (const q of L.guided) if (!(await ask(q, true, st))) return null;
    phase = 'solo'; ui.phase(2);
    for (const q of L.solo) if (!(await ask(q, false, st))) return null;

    /* จบบท: รถไฟมารับ ฮีโร่ เพื่อน หมา แมว ขึ้นรถไปด้วยกัน */
    await Voice.idle(); if (!alive) return null;
    phase = 'end'; curQ = null; onTap = null; ui.stim(null); ui.phase(3);
    cards.forEach(c => { c.vis = false; });
    await Rail.arrive(3); if (!alive) return null;
    await run(V3(Rail.wagonX(1), 0, 0.9)); if (!alive) return null;
    const hp = hero.root.position.clone(), fp = friend.root.position.clone(), top = Rail.top(1), top2 = Rail.top(2);
    hero.play('Jump', { restart: true, fade: 0.1 }); friend.play(friend.def.clips.jump ? 'jump' : 'idle', { restart: true });
    Rail.petRide('dog', 0, -0.45); Rail.petRide('cat', 0, 0.5);
    await tween(0.55, (k, u) => {
      hero.root.position.set(hp.x, top * k + Math.sin(u * Math.PI) * 0.9, hp.z + (Rail.ZT - hp.z) * k);
      friend.root.position.x = fp.x + (Rail.wagonX(2) - fp.x) * k; friend.root.position.z = fp.z + (Rail.ZT - fp.z) * k; friendY = top2 * k + Math.sin(u * Math.PI) * 0.9;
    }, ease.io);
    if (!alive) return null;
    friendY = top2; hero.root.rotation.y = 0; friend.root.rotation.y = 0;
    riders = [{ obj: hero.root, i: 1 }, { obj: friend.root, i: 2, fr: 1 }];
    hero.play('Dance_Loop', { loop: true, fade: 0.2 }); cheer(); Sfx.play('win');
    for (let i = 0; i < 3; i++) setTimeout(() => alive && confetti(V3(-3.5 + i * 3.5, Rail.top(i) + 2.6 + (i % 2), Rail.ZT + 1)), i * 300);
    await wait(1300); if (!alive) return null;
    await Rail.depart(1.9);
    return { stars, wrong: wrongAll, n: L.teach.length + L.guided.length + L.solo.length, rate: wrongSolo === 0 ? 3 : wrongSolo <= 2 ? 2 : 1, learned: L.teach.map(t => t.face), set: L.set };
  };

  /* ================= แผนที่บทเรียน: ทางเดินหินบนเกาะ แตะบทไหน ฮีโร่เดินไปหา แล้วเลือกโหมด ================= */
  /* 10 ธ.ค. 69 ผลตรวจ UX: จอตั้งเดิมบทหลุดขอบจอ › จอตั้งใช้ทางซิกแซกแนวตั้งแคบ ๆ (MPT) จอนอนใช้ทางโค้งเดิม (MPW) */
  const PER = 8, MPW = [[-6.3, 4.4], [-4.5, 1.4], [-2.7, 4.4], [-0.9, 1.4], [0.9, 4.4], [2.7, 1.4], [4.5, 4.4], [6.3, 1.4]],   // จอนอน: ซิกแซกซ้ายไปขวาเหมือนทิศการอ่าน ไม่มีบทหลบไปไกลด้านหลัง
    MPT = [[-1.9, 9.0], [1.9, 7.0], [-1.9, 5.0], [1.9, 3.0], [-1.9, 1.0], [1.9, -1.0], [-1.9, -3.0], [1.9, -5.0]];
  let MP = MPW;
  let mapOn = false, mw = null, mTheme = '', mcam = null, mStones = [], mNodes = [], mCur = 0, mPage = 0, mO = null, mWalk = null, mFocus = new THREE.Vector3(0, 0, 3);
  const mws = {};
  function mapWorld(th0) {
    const tall = Engine.W < Engine.H; MP = tall ? MPT : MPW; const th = th0 + (tall ? '|T' : '|W');
    if (mws[th]) return mws[th];
    const W = Places.build(th0, tall);   // 10 ธ.ค. 69 ฉากใหม่ประจำเรื่อง (งานวัด สวนสนุก ชายหาด ...) ไม่ใช้โลกของเกมเดิม
    const g = new THREE.Group(); W.scene.add(g); W.stones = [];
    const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    MP.forEach(([x, z], i) => {
      const st = new THREE.Group(); st.position.set(x, 0, z); g.add(st);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.32, 28), M('#f3ecdf')); base.position.y = 0.16; base.castShadow = base.receiveShadow = true; st.add(base);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.95, 0.12, 28), M('#ffffff')); top.position.y = 0.38; top.receiveShadow = true; st.add(top);
      const glow = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.5, 48), new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.06; st.add(glow);
      W.stones.push({ st, top, glow });
      if (i) { const [px, pz] = MP[i - 1], seg = Math.hypot(x - px, z - pz), nn = Math.max(4, Math.round(seg / 0.75)); for (let k = 1; k < nn; k++) { const u = k / nn; if (Math.hypot((x - px) * u, (z - pz) * u) < 1.3 || Math.hypot((x - px) * (1 - u), (z - pz) * (1 - u)) < 1.3) continue; const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.12, 16), M('#ffd36b', { roughness: 0.5 })); /* ทางเดินหินสีทองต่อกันชัด ๆ */ pb.position.set(px + (x - px) * u, 0.05, pz + (z - pz) * u); pb.receiveShadow = true; st.add(pb); pb.position.x -= x; pb.position.z -= z; } }
    });
    // ป้ายทางไปหน้าถัดไป (ประตูดอกไม้) ท้ายทาง
    const gate = new THREE.Group(); gate.position.set(tall ? 0 : 8.4, 0, tall ? -7.2 : 2.6); if (!tall) gate.rotation.y = Math.PI / 2; g.add(gate);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.22, 10, 28, Math.PI), M('#ff7aa8')); arch.position.y = 1.4; gate.add(arch);
    [-1.3, 1.3].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.4, 12), M('#ff7aa8')); p.position.set(x, 0.7, 0); gate.add(p); });
    W.gate = gate;
    return (mws[th] = W);
  }
  function mapOff() { if (!mapOn) return; mapOn = false; mNodes.forEach(n => n.el.remove()); mNodes = []; mWalk = null; }
  function mapCam(raw) {
    const asp = Engine.W / Math.max(1, Engine.H), tall = asp < 1;
    const want = V3(tall ? 0 : mFocus.x * 0.35, 0, tall ? mFocus.z - 2.2 : 3.2);   // จอตั้ง: เห็นทางข้างหน้ามากกว่าข้างหลัง
    const k = 1 - Math.exp(-(raw || 1) * 3); mcam.userData.f = (mcam.userData.f || want.clone()).lerp(want, k);
    const f = mcam.userData.f;
    if (tall) { const hf = 2 * Math.atan(Math.tan(mcam.fov * Math.PI / 360) * asp), d = Math.max(14, 5.6 / Math.tan(hf / 2)); mcam.position.set(0, d * 0.94, 2.2 + d * 0.36); mcam.lookAt(0, 0, 1.6); return; }   // จอตั้ง: มองจากบนลงเกือบตรง เห็นทั้ง 8 บทในจอเดียว   // จอตั้ง: ทางกว้าง ±1.9 เห็นครบทั้งซ้ายขวา กล้องเลื่อนตามฮีโร่
    { const hf = 2 * Math.atan(Math.tan(mcam.fov * Math.PI / 360) * asp), d = Math.max(12, 8.6 / Math.tan(hf / 2)); mcam.position.set(0, d * 0.66, 2.6 + d * 0.8); mcam.lookAt(0, 0, 0.4); }   // 10 ธ.ค. 69 มุมต่ำลงให้เห็นสิ่งปลูกสร้างประจำฉากด้านหลัง   // จอนอน: เห็นทั้งแถว 8 บทพอดีกว้างจอ
  }
  function mapTick(dt, raw) {
    const t = Engine.clock.t; mw.tick(t); hero.update(dt); Vfx.update(dt, raw);
    for (let i = tweens.length - 1; i >= 0; i--) { const tw = tweens[i]; tw.t += raw; const k = Math.min(1, tw.t / tw.dur); tw.fn(tw.e(k), k); if (k >= 1) { tweens.splice(i, 1); tw.res(); } }
    if (heroMove) { const m = heroMove, p = hero.root.position, dx = m.to.x - p.x, dz = m.to.z - p.z, d = Math.hypot(dx, dz), stp = m.speed * dt;
      if (d <= stp || d < 0.02) { p.x = m.to.x; p.z = m.to.z; heroMove = null; m.res(); } else { p.x += dx / d * stp; p.z += dz / d * stp; hero.root.rotation.y = Math.atan2(dx, dz); } }
    mFocus.set(hero.root.position.x, 0, hero.root.position.z); mapCam(raw);
    mw.stones.forEach((s, i) => { const n = mNodes[i]; s.st.visible = !!n; if (!n) return; s.glow.material.opacity = n.next ? 0.45 + Math.sin(t * 4) * 0.3 : n.done ? 0.25 : 0; s.top.material.color.set(n.lock ? '#cfd3de' : n.done ? '#ffe08a' : '#ffffff'); });
    mNodes.forEach(n => { const [x, z] = MP[n.k]; pv.set(x, 0.5, z).project(mcam); n.el.style.transform = `translate(${((pv.x * 0.5 + 0.5) * Engine.W).toFixed(1)}px, ${((-pv.y * 0.5 + 0.5) * Engine.H).toFixed(1)}px)`; });
  }
  const mPos = (k) => MP === MPT ? V3(MP[k][0] * 0.15, 0, MP[k][1] + 0.5) : V3(MP[k][0] + 1.35, 0, MP[k][1] + 0.15);   // ยืนข้างบท ไม่บังป้ายเรื่องใต้บท   // จอตั้ง: ยืนกลางทางระหว่างสองแถว ไม่ให้ป้ายบทบัง   // ยืนข้างหน้าหิน ไม่ให้ป้ายบทบังตัวฮีโร่
  /* o = { theme, hero, set, total, next(บทที่เปิดถึง), stars(L), face(L), cur, onPick(L, el), say } */
  K.map = async function (o) {
    hideAll(); try { K.stop(); } catch (e) { }
    mO = o; mw = mapWorld(o.place || 'park'); if (!mcam) mcam = new THREE.PerspectiveCamera(38, 1, 0.1, 1200);
    if (!hero || heroId !== hkey(o.hero)) await K.setHero(o.hero);
    reset(); if (friend) { friend.root.parent && friend.root.parent.remove(friend.root); }
    Engine.use(mw.scene, mcam); Vfx.attach(mw.scene, mcam); start(); mapOn = true; atHome = false;
    mw.scene.add(hero.root); hero.root.scale.setScalar(Engine.W < Engine.H ? 1.5 : 1.8); hero.play('Idle_Loop', { loop: true });   // แผนที่มองจากไกล ขยายฮีโร่ให้เห็นชัด
    const L0 = Math.max(0, Math.min(o.total - 1, o.cur));
    K.mapPage(Math.floor(L0 / PER), L0 % PER, true);
  };
  K.mapPage = function (pg, at, first) {
    mPage = Math.max(0, Math.min(Math.ceil(mO.total / PER) - 1, pg)); mNodes.forEach(n => n.el.remove()); mNodes = [];
    const layer = document.getElementById('kc-layer') || (layer0(), document.getElementById('kc-layer'));
    for (let k = 0; k < PER; k++) {
      const L = mPage * PER + k; if (L >= mO.total) break;
      const lock = false, done = mO.stars(L) > 0, next = L === mO.next, el = document.createElement('button');
      el.className = 'km' + (lock ? ' lock' : '') + (done ? ' done' : '') + (next ? ' next' : ''); el.style.setProperty('--c', mO.color || '#ff7aa8');
      el.innerHTML = `<span class="kmb"><b class="no">${L + 1}</b><span class="pv kf">${lock ? '<i class="lk"></i>' : mO.face(L)}</span></span><span class="ms">${[1, 2, 3].map(i => `<i class="${i <= mO.stars(L) ? 'on' : ''}"></i>`).join('')}</span>${mO.label ? (lb => `<span class="mt">${lb.t && (k === 0 || L === 0 || mO.label(L - 1).t !== lb.t) ? `<b>${Vfx.esc(lb.t)}</b>` : ''}<em>${Vfx.esc(lb.s)}</em></span>`)(mO.label(L)) : ''}`;   // เรื่องขึ้นป้ายที่บทแรกของเรื่อง (และบทแรกของหน้า)   // 10 ธ.ค. 69 ป้ายบอกเรื่องของบท
      el.setAttribute('aria-label', 'บทที่ ' + (L + 1) + (mO.label ? ' ' + mO.label(L).t + ' ' + mO.label(L).s : ''));
      el.onclick = () => K.mapGo(k); layer.appendChild(el); mNodes.push({ el, k, L, lock, done, next });
    }
    mCur = Math.max(0, Math.min(mNodes.length - 1, at || 0));
    const p = mPos(mCur); hero.root.position.set(p.x, p.y, p.z); hero.root.rotation.y = 0; heroMove = null;
    mcam.userData.f = null; mFocus.set(p.x, 0, p.z);
    if (!first) { Vfx.burst(p.clone().add(V3(0, 1, 0)), { n: 24, color: '#ffe066', speed: 4, up: true }); hero.play('Jump', { restart: true }); }
    mO.onPage && mO.onPage(mPage, Math.ceil(mO.total / PER));
  };
  function layer0() { layer(); }
  /* แตะบท: ฮีโร่เดินตามทางหินผ่านทีละก้อนไปถึงบทนั้น แล้วเปิดเมนูโหมด */
  K.mapGo = async function (k) {
    const n = mNodes[k]; if (!n || mWalk) return;
    if (n.lock) { n.el.classList.remove('shake'); void n.el.offsetWidth; n.el.classList.add('shake'); Sfx.play('dodge'); mO.say && mO.say('lock'); return; }
    Sfx.play('click'); const my = mWalk = {};
    hero.play('Jog_Fwd_Loop', { loop: true, fade: 0.12, speed: 1.1 });
    const dir = k > mCur ? 1 : -1;
    for (let i = mCur; i !== k; i += dir) { const p = mPos(i + dir); await new Promise(res => { heroMove = { to: p, speed: 6.5, res }; }); if (mWalk !== my || !mapOn) return; mCur = i + dir; }
    mWalk = null; hero.play('Idle_Loop', { loop: true, fade: 0.2 }); face(hero, V3(hero.root.position.x, 0, hero.root.position.z + 5));
    Vfx.ring(mPos(k), { color: '#ffe066', radius: 1.6, dur: 0.5, y: 0.5 });
    mO.onPick(n.L, n.el);
  };
  K.mapDebug = () => ({ on: mapOn, cur: mCur, page: mPage, nodes: mNodes.map(n => ({ L: n.L, lock: n.lock })), walking: !!mWalk });

  /* ================= มินิเกม 1: ฟองสบู่เวทมนตร์ ฟองลอยขึ้นมีคำตอบอยู่ข้างใน ยิงเวทใส่ฟองที่ถูก ================= */
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.2);
  function screenToWorld(x, y) { ray.setFromCamera({ x: x / Engine.W * 2 - 1, y: -(y / Engine.H) * 2 + 1 }, cam); const p = new THREE.Vector3(); return ray.ray.intersectPlane(plane, p) ? p : V3(0, 2.5, 0.2); }
  async function prepGame(o) {
    NEUT = !!(o.lesson && o.lesson.neutral); tint(); mapOff(); atHome = false; ensure(o.theme); useWorld(); start(); reset(); stand();
    if (!hero || heroId !== hkey(o.hero)) await K.setHero(o.hero);
    w.scene.add(hero.root); hero.root.position.copy(HOME); hero.root.scale.setScalar(1.3); face(hero, V3(0, 0, 12)); hero.play('Idle_Loop', { loop: true });
    await setFriend(o.friend);
  }
  /* ================= ลานเล่นกับเพื่อนสัตว์ (10 ธ.ค. 69): ฮีโร่ที่แต่งตัวแล้ว + เพื่อนสัตว์ 1 ตัว ในฉากสวนสนุก ================= */
  let yardOn = false, yw = null, ywKey = '', ycam = null, ymon = null, ymonId = '';
  const YH = () => Engine.W < Engine.H ? V3(-0.85, 0, 2.2) : V3(-1.35, 0, 2.2), YM = () => Engine.W < Engine.H ? V3(0.85, 0, 2.2) : V3(1.35, 0, 2.2);
  function yardCam() {
    const asp = Engine.W / Math.max(1, Engine.H), tall = asp < 1, half = tall ? 1.9 : 2.2, fov = ycam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(fov / 2) * asp), d = Math.max(5.2, half / Math.tan(hf / 2));
    // ตัวละครอยู่ครึ่งบนของจอ ครึ่งล่างเป็นแผงเกม
    ycam.position.set(0, 1.2 + d * 0.22, 2.2 + d); ycam.lookAt(0, tall ? -0.55 : innerHeight < 520 ? 0 : 0.02, 2.2);   // 10 ธ.ค. 69 ใกล้ขึ้น ตัวละครใหญ่ขึ้น
  }
  function yardTick(dt, raw) {
    const t = Engine.clock.t; yw.tick(t); hero && hero.update(dt); ymon && ymon.update(dt); Vfx.update(dt, raw); if (cb) codeCam(); else yardCam();
    if (cb) { cb.food.visible && (cb.food.position.y = 0.85 + Math.sin(t * 3) * 0.08); cb.glow.material.opacity = 0.55 + Math.sin(t * 4) * 0.3; cb.dots.forEach(m => m.scale.setScalar(1 + 0.35 * Math.max(0, Math.sin(t * 5 - m.userData.i * 0.7)))); }
    for (let i = tweens.length - 1; i >= 0; i--) { const tw = tweens[i]; tw.t += raw; const k = Math.min(1, tw.t / tw.dur); tw.fn(tw.e(k), k); if (k >= 1) { tweens.splice(i, 1); tw.res(); } }
    if (ymon && ymon.def.fly) ymon.root.position.y = (cb ? 0.6 : 0.35) + Math.sin(t * 2.2) * 0.1;
  }
  K.yard = async function (o) {
    mapOff(); atHome = false; phase = '';
    const key = (o.place || 'park') + (Engine.W < Engine.H ? '|T' : '|W');
    if (ywKey !== key) { yw = Places.build(o.place || 'park', Engine.W < Engine.H); ywKey = key; }
    if (!ycam) ycam = new THREE.PerspectiveCamera(38, 1, 0.1, 400);
    if (!hero || heroId !== hkey(o.hero)) await K.setHero(o.hero);
    Engine.use(yw.scene, ycam); Vfx.attach(yw.scene, ycam); start(); yardOn = true;
    yw.scene.add(hero.root); hero.root.scale.setScalar(1); const hp = YH(); hero.root.position.copy(hp); face(hero, V3(0.4, 0, 6)); hero.play('Idle_Loop', { loop: true });
    await K.yardMon(o.mon); yardCam();
  };
  K.yardMon = async function (id) {
    if (!id || (ymon && ymonId === id)) return;
    const m = await Friends.make(id);
    if (ymon) { yw.scene.remove(ymon.root); }
    ymon = m; ymonId = id; const p = YM(); m.root.position.copy(p); m.root.scale.multiplyScalar(1.25); m.root.rotation.y = -0.45; yw.scene.add(m.root);
    Vfx.burst(p.clone().add(V3(0, 0.8, 0)), { n: 22, color: '#ffe066', speed: 3.5, up: true });
    if (m.has('yes')) { m.play('yes', { restart: true }); setTimeout(() => ymon === m && m.play('idle', { loop: true }), 1400); }
  };
  /* จุดบนจอ (px) ของปากเพื่อน / มือฮีโร่ สำหรับให้ของบินไปหา */
  K.yardPt = (who) => { const o = who === 'hero' ? hero : ymon; if (!o) return { x: Engine.W / 2, y: Engine.H / 3 }; const p = o.root.position.clone(); p.y += who === 'hero' ? 0.9 : (o.def.h || 1) * 0.9; pv.copy(p).project(ycam); return { x: (pv.x * 0.5 + 0.5) * Engine.W, y: (-pv.y * 0.5 + 0.5) * Engine.H }; };
  K.yardDo = function (act, hex) {
    if (!ymon || !hero) return; const mp = ymon.root.position.clone().add(V3(0, (ymon.def.h || 1) * 0.9, 0));
    if (act === 'give') { face(hero, ymon.root.position); hero.play('Interact', { restart: true, fade: 0.1 }); setTimeout(() => { if (!hero) return; hero.play('Idle_Loop', { loop: true, fade: 0.25 }); face(hero, V3(0.4, 0, 6)); }, 1100); }
    if (act === 'eat') { ymon.play(ymon.has('jump') ? 'jump' : 'yes', { restart: true }); Vfx.burst(mp, { n: 16, color: hex || '#ffd36b', speed: 2.5, up: true }); setTimeout(() => ymon && ymon.play('idle', { loop: true }), 1200); }
    if (act === 'happy') { ymon.play(ymon.has('dance') ? 'dance' : 'yes', { restart: true }); hero.play('Jump', { restart: true }); confetti(mp.clone().add(V3(0, 1.2, 0)));
      Vfx.burst(mp, { n: 30, color: '#ff8fc0', speed: 3.5, up: true }); setTimeout(() => { ymon && ymon.play('idle', { loop: true }); hero && hero.play('Idle_Loop', { loop: true, fade: 0.25 }); }, 1800); }
    if (act === 'wash') for (let i = 0; i < 4; i++) setTimeout(() => ymon && Vfx.burst(mp.clone().add(V3(0, 0.9, 0)), { n: 26, color: '#8fdcff', speed: 3 }), i * 180);
    if (act === 'shine') Vfx.burst(mp, { n: 34, color: '#fff3a8', speed: 3.2, up: true });
    if (act === 'splash') { Vfx.burst(mp, { n: 40, color: hex || '#ff8a3d', speed: 4, up: true }); ymon.play('yes', { restart: true }); setTimeout(() => ymon && ymon.play('idle', { loop: true }), 1200); }
    if (act === 'no') { ymon.play(ymon.has('no') ? 'no' : 'idle', { restart: true }); setTimeout(() => ymon && ymon.play('idle', { loop: true }), 1100); }
  };
  /* ===== เกมเขียนโค้ด 3D (10 ธ.ค. 69 ครูสั่ง: จอเล็กไป ใช้ตัวละคร 3D จริง เน้นชัด) =====
     กระดานบนพื้นลาน เพื่อนตัวจริงเดินทีละช่อง กล้องมองลงจากด้านหน้าให้กระดานเต็มครึ่งบนของจอ
     K.codeBoard({ cw, ch, s:[x,y], g:[x,y], wet:Set('x,y'), food:'assets/...webp' }) · codeMove(d) codeBump(d) codeWet(d) codeReset() codeWin() codeHint(path) codeEnd() */
  const CB_T = 1.0, CBD = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] };
  let cb = null;
  const cbPos = (x, y) => V3(cb.x0 + x * CB_T, 0, cb.z0 + y * CB_T);
  function codeCam() {
    const asp = Engine.W / Math.max(1, Engine.H), fov = ycam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(fov / 2) * asp);
    const bw = cb.cw * CB_T + 0.9, bd = cb.ch * CB_T + 0.6, cz = cb.z0 + (cb.ch - 1) * CB_T / 2;
    // กระดานกว้าง bw ต้องพอดีความกว้างจอ และลึก bd ต้องอยู่ในราว 60% บนของจอ (แผงปุ่มอยู่ล่าง/ขวา)
    const side = asp >= 1.25, dW = (bw / (side ? 0.66 : 1)) / 2 / Math.tan(hf / 2), dH = (bd / (side ? 0.92 : 0.6)) / 2 / Math.tan(fov / 2);
    const d = Math.max(dW, dH) * 1.02, ang = 0.95, sx = side ? -bw * 0.22 : 0;
    ycam.position.set(-sx, Math.sin(ang) * d, cz + Math.cos(ang) * d); ycam.lookAt(-sx, 0, cz + (side ? 0 : bd * 0.2));
  }
  K.codeBoard = function (o) {
    K.codeEnd(true);
    const g = new THREE.Group(), cw = o.cw, ch = o.ch; cb = { g, cw, ch, x0: -(cw - 1) * CB_T / 2, z0: 2.4 - (ch - 1) * CB_T / 2, s: o.s, dots: [], t: 0 };
    const M = (c, x) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.75 }, x || {}));
    const base = new THREE.Mesh(new THREE.BoxGeometry(cw * CB_T + 0.36, 0.14, ch * CB_T + 0.36), M('#fff4d6')); base.position.set(0, 0.07, cb.z0 + (ch - 1) * CB_T / 2); base.receiveShadow = true; g.add(base);
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(CB_T * 0.92, 0.12, CB_T * 0.92), M((x + y) % 2 ? '#8fd16a' : '#a8e07f')); t.position.copy(cbPos(x, y)); t.position.y = 0.2; t.receiveShadow = true; g.add(t);
      if (o.wet.has(x + ',' + y)) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(CB_T * 0.4, CB_T * 0.42, 0.04, 32), M('#3b9fe0', { roughness: 0.15, metalness: 0.1 })); w.position.copy(cbPos(x, y)); w.position.y = 0.28; g.add(w);
        const r = new THREE.Mesh(new THREE.TorusGeometry(CB_T * 0.26, 0.025, 8, 32), new THREE.MeshBasicMaterial({ color: '#d9f3ff' })); r.rotation.x = -Math.PI / 2; r.position.copy(w.position); r.position.y = 0.31; g.add(r);
      }
    }
    // จุดเริ่ม: วงสีเหลือง
    const st = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 32), new THREE.MeshBasicMaterial({ color: '#ffd23f', side: THREE.DoubleSide })); st.rotation.x = -Math.PI / 2; st.position.copy(cbPos(o.s[0], o.s[1])); st.position.y = 0.27; g.add(st);
    // อาหาร: ภาพจริงตั้งบนช่องเป้าหมาย ลอยขึ้นลง + วงแสง
    const tex = new THREE.TextureLoader().load(o.food); tex.colorSpace = THREE.SRGBColorSpace;
    const food = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true })); food.scale.set(0.95, 0.95, 1); food.position.copy(cbPos(o.g[0], o.g[1])); food.position.y = 0.85; g.add(food);
    const gl = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.46, 32), new THREE.MeshBasicMaterial({ color: '#fff3a8', transparent: true, opacity: 0.85, side: THREE.DoubleSide })); gl.rotation.x = -Math.PI / 2; gl.position.copy(cbPos(o.g[0], o.g[1])); gl.position.y = 0.27; g.add(gl);
    cb.food = food; cb.glow = gl;
    yw.scene.add(g);
    // ซ่อนของประดับในฉากที่ทับกระดาน (พุ่มไม้ ม้านั่ง) ไว้ก่อน เล่นจบแล้วคืน
    const bx0 = cb.x0 - 1.4, bx1 = cb.x0 + (cw - 1) * CB_T + 1.4, bz0 = cb.z0 - 2.2, bz1 = cb.z0 + (ch - 1) * CB_T + 3, bb = new THREE.Box3(), sz = new THREE.Vector3(); cb.hid = [];
    yw.scene.children.forEach(c => { if (c === g || (hero && c === hero.root) || (ymon && c === ymon.root) || c.isLight || !c.visible) return; bb.setFromObject(c); if (bb.isEmpty()) return; bb.getSize(sz); if (sz.x > 7 || sz.z > 7) return;
      const p = bb.getCenter(new THREE.Vector3()); if (p.x > bx0 && p.x < bx1 && p.z > bz0 && p.z < bz1) { c.visible = false; cb.hid.push(c); } });
    if (ymon) { ymon.root.position.copy(cbPos(o.s[0], o.s[1])); ymon.root.position.y = 0.26; ymon.root.rotation.y = Math.PI; ymon.play('idle', { loop: true }); }
    if (hero) { hero.root.position.set(cb.x0 + 0.4, 0, cb.z0 - 1.05); face(hero, cbPos(o.s[0], o.s[1])); hero.play('Idle_Loop', { loop: true }); }   // ยืนหลังกระดานเชียร์
  };
  const cbAt = () => { const p = ymon.root.position; return [Math.round((p.x - cb.x0) / CB_T), Math.round((p.z - cb.z0) / CB_T)]; };
  const cbStep = async (d, part) => {
    const [x, y] = cbAt(), from = ymon.root.position.clone(), to = cbPos(x + CBD[d][0] * part, y + CBD[d][1] * part); to.y = from.y;
    face(ymon, cbPos(x + CBD[d][0], y + CBD[d][1])); if (ymon.has('walk')) ymon.play('walk', { loop: true });
    await tween(0.38, (e) => { ymon.root.position.lerpVectors(from, to, e); }, ease.io);
    return from;
  };
  K.codeMove = async (d) => { if (!cb || !ymon) return; await cbStep(d, 1); ymon.play('idle', { loop: true }); };
  K.codeBump = async (d) => { if (!cb || !ymon) return; const from = await cbStep(d, 0.4); Vfx.burst(ymon.root.position.clone().add(V3(CBD[d][0] * 0.3, 0.6, CBD[d][1] * 0.3)), { n: 14, color: '#ffffff', speed: 2.5 });
    if (ymon.has('no')) ymon.play('no', { restart: true }); const now = ymon.root.position.clone(); await tween(0.3, (e) => ymon.root.position.lerpVectors(now, from, e)); };
  K.codeWet = async () => { if (!cb || !ymon) return; Vfx.burst(ymon.root.position.clone().add(V3(0, 0.4, 0)), { n: 40, color: '#6cc8ff', speed: 3.5, up: true }); if (ymon.has('no')) ymon.play('no', { restart: true }); };
  K.codeReset = async () => { if (!cb || !ymon) return; await wait(250); ymon.root.position.copy(cbPos(cb.s[0], cb.s[1])); ymon.root.position.y = 0.26; ymon.root.rotation.y = Math.PI; ymon.play('idle', { loop: true });
    Vfx.burst(ymon.root.position.clone().add(V3(0, 0.6, 0)), { n: 18, color: '#ffe066', speed: 2.5, up: true }); K.codeHint(null); };
  K.codeWin = async () => { if (!cb || !ymon) return; const f = cb.food, a = f.position.clone(), b = ymon.root.position.clone().add(V3(0, (ymon.def.h || 1) * 0.8, 0));
    await tween(0.42, (e) => { f.position.lerpVectors(a, b, e); f.scale.setScalar(0.95 * (1 - e * 0.8)); }); f.visible = false; K.yardDo('eat'); await wait(500); K.yardDo('happy'); };
  K.codeHint = (path) => { if (!cb) return; cb.dots.forEach(m => cb.g.remove(m)); cb.dots = [];
    (path || []).forEach((c, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffb020' })); m.position.copy(cbPos(c.x, c.y)); m.position.y = 0.42; m.userData.i = i; cb.g.add(m); cb.dots.push(m); }); };
  K.codeEnd = (keep) => { if (!cb) return; yw && yw.scene.remove(cb.g); (cb.hid || []).forEach(c => { c.visible = true; }); cb = null;
    if (!keep) { if (ymon) { ymon.root.position.copy(YM()); ymon.root.rotation.y = -0.45; ymon.play('idle', { loop: true }); } if (hero) { hero.root.position.copy(YH()); face(hero, V3(0.4, 0, 6)); } } };
  K.codeDebug = () => cb && ymon ? { at: cbAt(), food: cb.food.visible } : null;
  K.yardOff = () => { yardOn = false; };
  /* 19 ธ.ค. 69 ครูสั่ง: เกมฟองสบู่ต้องต่างจากเกมตอบคำถาม › ฟองลอยขึ้นมาเรื่อย ๆ หลายฟอง (คำตอบถูกปนกับตัวลวง)
     เด็กไล่แตะฟองที่ถูกให้แตกครบ 3 ฟองต่อ 1 โจทย์ แตะแล้วแตกทันที ไม่ต้องรอ · ฟองไม่ลอยทับแผงโจทย์ (แตกเองก่อนถึง) */
  const BUB_NEED = 3;
  K.bubble = async function (o) {
    const L = o.lesson, qs = L.guided.concat(L.solo), ui = o.ui, say = o.say; let alive = true, stars = 0, wrong = 0; saidIns = new Set();
    K.stop = () => { alive = false; onTap = null; Voice.stop(); document.querySelectorAll('.kh-bub').forEach(b => b.remove()); };
    await prepGame(o); if (!alive) return null;
    phase = 'bubble'; ui.phase(0); await Promise.race([say(['read/p_bub3']), wait(7000)]);
    const box = document.createElement('div'); box.className = 'kh-bub fly'; document.body.appendChild(box);
    for (const q of qs) {
      if (!alive) return null; curQ = q; ui.stim(q); ensureOrb(); orbOn = true;
      box.innerHTML = `<div class="bm"><b>แตะฟองที่ถูก</b>${'<i></i>'.repeat(BUB_NEED)}</div>`; const pips = [...box.querySelectorAll('.bm i')];
      await Voice.idle(); if (!alive) { box.remove(); return null; }
      let started = false, askP; { const a = askNow(q); box.classList.add('wait'); const go = () => { started = true; box.classList.remove('wait'); }; setTimeout(go, 5000); askP = a.length ? say(a) : Promise.resolve(); askP.then(go, go); }   // ฟองเริ่มลอยเมื่อพูดโจทย์จบ
      const n = q.opts.length, S = KH_DATA[q.set].say;
      const ok = await new Promise(resolve => {
        let got = 0, done = false, live = [], last = performance.now(), nextAt = 0, sinceOk = 9, told = false, lanes = [], hint = 0, t = 0, okRun = 0;
        K.replay = () => alive && say(q.ask);
        const rehint = () => { clearTimeout(hint); hint = setTimeout(() => { if (alive && !done) { nudge(q, say); rehint(); } }, 9000); };
        askP.then(rehint, rehint);
        const hit = async (it) => {
          if (done || !alive || it.dead) return; it.dead = true; const b = it.el, r = b.getBoundingClientRect();
          if (it.o === q.ok) {
            got++; pips[got - 1] && pips[got - 1].classList.add('on'); b.classList.add('pop'); setTimeout(() => b.remove(), 420); Sfx.play('right'); rehint();
            K.cast(screenToWorld(r.left + r.width / 2, r.top + r.height / 2), true); setTimeout(() => { if (alive && !done) orbOn = true; }, 900);
            if (got < BUB_NEED) return;
            done = true; clearTimeout(hint); Voice.stop(); orbOn = false; stars++; ui.star(stars); live.forEach(x => x !== it && x.el.classList.add('fade'));
            const said = say([].concat(q.okSay, 150, S.praise[Math.floor(Math.random() * S.praise.length)])); cheer(); pose('Jump', 800);
            await K.bigCard(q.bigFace || q.opts[q.ok], q.set, b, 'magic', said); resolve(true);
          } else {
            wrong++; b.classList.add('shake', 'dead'); b.disabled = true; Sfx.play('dodge');
            if (!told) { told = true; Voice.stop(); await say([S.wrong[Math.floor(Math.random() * 3)]]); if (q.read) lookStim(); if (alive && !done) say(q.hint); }   // บอกว่าผิดครั้งเดียวต่อข้อ ไม่พูดซ้ำทุกฟอง
          }
        };
        const spawn = (W, H, s, x0, x1) => {
          const nL = Math.max(2, Math.floor((x1 - x0) / (s * 1.06)) + 1); let ln; const avoid = lanes.slice(-Math.min(3, nL - 1));
          do { ln = Math.floor(Math.random() * nL); } while (avoid.includes(ln)); lanes.push(ln);
          let oi; if (okRun < 2 && (sinceOk >= 3 || Math.random() < 0.34)) { oi = q.ok; sinceOk = 0; okRun++; } else { okRun = 0; do { oi = Math.floor(Math.random() * n); } while (oi === q.ok); sinceOk++; }
          const f = q.opts[oi], b = document.createElement('button'); b.className = 'bb'; b.dataset.o = oi; b.style.setProperty('--c', SLOT_COL[oi % 3]); b.dataset.cn = SLOT_SH[oi % 3];
          b.innerHTML = `<span class="in kf${f.g != null && (f.img || f.cnt) ? ' mix' : ''}">${K.faceHTML(f, q.set)}</span>`;
          const it = { el: b, o: oi, x: nL > 1 ? x0 + (x1 - x0) * ln / (nL - 1) : (x0 + x1) / 2, y: H + s * 0.6, v: (H / (7.5 + Math.random() * 2)), ph: Math.random() * 6.28, dead: false };
          b.addEventListener('pointerdown', (e) => { e.preventDefault(); hit(it); }); b.onclick = () => hit(it);
          box.appendChild(b); live.push(it);
        };
        const tick = (now) => {
          if (!alive || done || !box.isConnected) return; requestAnimationFrame(tick);
          const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!started) return; t += dt;
          const W = innerWidth, H = innerHeight, s = (live[0] && live[0].el.offsetWidth) || Math.max(112, Math.min(180, Math.min(W, H) * 0.29));
          // แผงโจทย์: แบบชิดซ้าย (ภาพ ตั้งบวกลบ) ฟองอยู่ทางขวาของแผง · แบบแถบบน ฟองแตกเองก่อนลอยถึงแผง ไม่บังโจทย์
          const st = document.querySelector('.kh-stim:not([hidden])'), sr = st ? st.getBoundingClientRect() : null, side = !!(st && st.classList.contains('side'));
          const x0 = (side ? sr.right + 14 : 8) + s / 2, x1 = Math.max(x0 + 1, W - s / 2 - 8), top0 = Math.min(H * 0.3, 84);
          if (t >= nextAt) { spawn(W, H, s, x0, x1); nextAt = t + (H / (H / 8.5)) / Math.min(6, Math.max(3, Math.floor((x1 - x0) / (s * 1.06)) + 1)) * (0.85 + Math.random() * 0.3); }
          for (let i = live.length - 1; i >= 0; i--) { const it = live[i]; if (!it.el.isConnected) { live.splice(i, 1); continue; }
            if (it.el.classList.contains('pop')) continue;
            it.y -= it.v * dt; const x = it.x + Math.sin(t * 1.3 + it.ph) * 12, lim = (sr && !side && x + s / 2 > sr.left - 6 && x - s / 2 < sr.right + 6 ? sr.bottom + 8 : top0) + s / 2;
            it.el.style.transform = `translate3d(${(x - s / 2).toFixed(1)}px, ${(it.y - s / 2).toFixed(1)}px, 0)`;
            if (it.y <= lim) { it.dead = true; it.el.classList.add('out'); const e = it.el; setTimeout(() => e.remove(), 320); live.splice(i, 1); } }
        };
        requestAnimationFrame(tick);
      });
      if (!ok || !alive) { box.remove(); return null; }
    }
    box.remove(); ui.stim(null); curQ = null; orbOn = false; hero.play('Dance_Loop', { loop: true }); cheer(); Sfx.play('win');
    for (let i = 0; i < 3; i++) setTimeout(() => alive && confetti(V3(-3 + i * 3, 3.5, 1)), i * 300);
    await wait(1500);
    return alive ? { stars, wrong, rate: wrong <= 1 ? 3 : wrong <= 4 ? 2 : 1, learned: L.teach.map(t => t.face), set: L.set } : null;
  };

  /* ================= มินิเกม 2: จับคู่การ์ด เปิดทีละ 2 ใบ ภาพคู่กับตัวหนังสือ ได้ยินเสียงทุกครั้งที่เปิด ================= */
  function halves(f) {
    if (f.img && f.g != null) return [{ img: f.img }, f.parts ? { g: f.g, parts: f.parts } : f.sen ? { g: f.g, sen: 1 } : { g: f.g }];
    if (f.cnt && f.g != null) return [{ cnt: f.cnt }, { g: f.g }];
    if (f.pv && f.g != null) return [{ pv: f.pv }, { g: f.g }];   // จับคู่ แผ่น แท่ง ก้อน กับตัวเลข
    if (f.col) return [{ col: f.col }, { g: String(f.res) }];
    if (f.mix) return [{ mix: f.mix.slice(0, 2) }, { img: f.mix[2] }];   // จับคู่ สองสี กับสีที่ได้   // จับคู่โจทย์ตั้งบวกลบกับคำตอบ
    return [Object.assign({}, f), Object.assign({}, f)];
  }
  K.match = async function (o) {
    const L = o.lesson, ui = o.ui, say = o.say; let alive = true, pairs = 0, miss = 0;
    K.stop = () => { alive = false; Voice.stop(); document.querySelectorAll('.kh-mem').forEach(b => b.remove()); };
    await prepGame(o); if (!alive) return null;
    phase = 'match'; ui.phase(0); ui.stim(null);
    const deck = []; L.teach.forEach((t, k) => halves(t.face).forEach((f, j) => deck.push({ k, f, say: t.say, mute: j === 1 && t.face.g != null && !!(t.face.img || t.face.cnt) })));
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    const box = document.createElement('div'); box.className = 'kh-mem'; document.body.appendChild(box);
    box.innerHTML = deck.map((d, i) => `<button class="mc" data-i="${i}"><span class="bk"><i></i></span><span class="fr kf${d.f.g != null && (d.f.img || d.f.cnt) ? ' mix' : ''}">${K.faceHTML(d.f, L.set)}</span></button>`).join('');
    say(['read/p_mem']); K.replay = () => alive && say(['read/p_mem']);
    const els = [...box.querySelectorAll('.mc')];
    await new Promise(resolve => {
      let open = [], busy = false;
      els.forEach((b, i) => b.onclick = async () => {
        if (busy || !alive || b.classList.contains('up') || b.classList.contains('got')) return;
        Sfx.play('click'); b.classList.add('up'); open.push(i); Voice.stop(); if (!deck[i].mute) say(deck[i].say);
        if (open.length < 2) return;
        busy = true; const [a, c] = open; open = [];
        await wait(900); if (!alive) return resolve();
        if (deck[a].k === deck[c].k) {
          pairs++; ui.star(pairs); Sfx.play('right'); els[a].classList.add('got'); els[c].classList.add('got'); cheer(); pose('Jump', 800);
          const t = L.teach[deck[a].k]; const said = say(['read/p_mem_ok', 200].concat(t.say));
          await K.bigCard(t.face, L.set, els[a], 'magic', said);
          if (pairs === L.teach.length) { setTimeout(resolve, 300); return; }
        } else { miss++; Sfx.play('dodge'); els[a].classList.add('shake'); els[c].classList.add('shake'); await wait(500); els[a].classList.remove('up', 'shake'); els[c].classList.remove('up', 'shake'); }
        busy = false;
      });
    });
    box.remove(); if (!alive) return null;
    hero.play('Dance_Loop', { loop: true }); Sfx.play('win'); for (let i = 0; i < 3; i++) setTimeout(() => alive && confetti(V3(-3 + i * 3, 3.5, 1)), i * 300);
    await wait(1400);
    return alive ? { stars: pairs, wrong: miss, rate: miss <= 2 ? 3 : miss <= 5 ? 2 : 1, learned: L.teach.map(t => t.face), set: L.set } : null;
  };
  K.stop = () => { };
  K.replay = () => { };
  K.seen = () => [];
  K.debug = () => ({ hinted: () => !!(curQ && curQ._hinted), orb: () => !!(orb && orb.visible), mode: () => Rail.mode, cards, hero, friend, cam, tap: (i) => onTap && onTap(i), canTap: () => !!onTap && Rail.stopped(), ball: () => ({ state: ballState, vis: !!(ball && ball.visible) }), q: () => curQ, phase: () => phase, scene: () => w && w.scene });
  return K;
})();

/* ---- 80-ui.js ---- */
/* ===== หน้าจอ: หน้าบ้าน (เลือกชั้น เลือกเกาะ) · แถบระหว่างเล่น · หน้าจบรอบ
   ปุ่มใหญ่ แตะง่าย ตัวหนังสือน้อย ทุกอย่างมีเสียงพูดกำกับ · ไม่มีอะไรชิดขอบจอ ===== */
const KUI = (() => {
  const U = {};
  const ui = () => document.getElementById('ui');
  const svg = (p, vb) => `<svg viewBox="${vb || '0 0 24 24'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    home: svg('<path d="M3 11l9-7 9 7"/><path d="M5.5 10v9h13v-9"/><path d="M10 19v-5h4v5"/>'),
    ear: svg('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7"/><path d="M19 6a8.5 8.5 0 010 12"/>'),
    mute: svg('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),
    full: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    unfull: svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
    swap: svg('<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c.6-4 3.4-6 7-6s6.4 2 7 6"/>'),
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z" fill="currentColor"/></svg>',
    math: svg('<path d="M7 5v8M3 9h8M14 9h7M5 17l5 4M10 17l-5 4M14 17h7M14 21h7"/>'),
    thai: '<svg viewBox="0 0 24 24"><text x="12" y="19" text-anchor="middle" font-family="KH Sarabun,sans-serif" font-weight="900" font-size="21" fill="currentColor">ก</text></svg>',
    eng: '<svg viewBox="0 0 24 24"><text x="12" y="19" text-anchor="middle" font-family="KH Sarabun,sans-serif" font-weight="900" font-size="18" fill="currentColor">Ab</text></svg>',
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M5.5 18.5l1.9-1.9M16.6 7.4l1.9-1.9"/>'),
    go: svg('<path d="M8 5l8 7-8 7z" fill="currentColor"/>'), back: svg('<path d="M16 5l-8 7 8 7z" fill="currentColor"/>'),
    book: svg('<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z"/><path d="M12 6v13"/>'),
    hanger: svg('<path d="M12 7.5a2.2 2.2 0 112.2-2.2c0 1.3-2.2 1.6-2.2 3.4"/><path d="M12 8.7L2.8 15.6c-.9.7-.4 2 .7 2h17c1.1 0 1.6-1.3.7-2z"/>'),
    none: svg('<circle cx="12" cy="12" r="8.5"/><path d="M6 18L18 6"/>'), check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), lockc: svg('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>'),
    chart: svg('<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'), again: svg('<path d="M19 12a7 7 0 11-2.3-5.2M17.5 3.5v3.8h-3.8"/>')
  };
  U.IC = IC;
  U.clear = () => { ui().innerHTML = ''; document.documentElement.classList.remove('kh-athome'); };
  const mount = (html, cls) => { const d = document.createElement('div'); d.className = cls || ''; d.innerHTML = html; ui().appendChild(d); return d; };
  /* 10 ธ.ค. 69 ครูขอ "ปุ่มฟูลสกรีนควรมีทุกหน้า": ปุ่มเดียวลอยอยู่ที่เดิมทุกหน้า (ขวาของปุ่มกลับ/บ้าน) ไม่ถูกล้างเมื่อเปลี่ยนหน้า
     iPhone ที่ยังไม่ได้เปิดจากไอคอน › เปิดหน้าสอนเพิ่มไปหน้าจอโฮม (KKFull) · เปิดจากไอคอนแล้ว (kk-standalone) ซ่อนปุ่ม */
  const fsBtn = () => {
    const de = document.documentElement, api = !!(de.requestFullscreen || de.webkitRequestFullscreen), K = window.KKFull;
    if ((K && K.standalone) || de.classList.contains('kk-standalone')) return;
    if (!api && !(K && K.needGuide)) return;
    const b = document.createElement('button'); b.className = 'kb ic kh-fsb'; b.type = 'button';
    const draw = () => { const on = !!document.fullscreenElement; b.innerHTML = on ? IC.unfull : IC.full; b.setAttribute('aria-label', on ? 'ออกจากเต็มจอ' : 'เต็มจอ'); de.classList.toggle('kh-isfs', on); };
    b.onclick = () => { try { Sfx.play('click'); } catch (e) { } if (!api && K && K.needGuide) { K.guide(); return; } fsToggle(); };
    document.addEventListener('fullscreenchange', draw); draw(); document.body.appendChild(b); de.classList.add('kh-hasfs');
  };
  if (document.body) setTimeout(fsBtn, 0); else document.addEventListener('DOMContentLoaded', fsBtn);
  const fsToggle = () => { const d = document, el = d.documentElement; try { if (d.fullscreenElement) d.exitFullscreen(); else Landscape.full(); } catch (e) { } };   // 10 ธ.ค. 69 เต็มจอแล้วล็อกแนวนอน

  /* หน้าบ้าน: o = { save, subjects, onGrade(g), onPlay(subj), onHero(), onMute() } */
  U.home = function (o) {
    U.clear(); document.documentElement.classList.add('kh-athome');   // หน้าแรกไม่มีปุ่มกลับ › ปุ่มเต็มจอชิดมุม
    const s = o.save;
    const el = mount(`
      <div class="kh-top"><div class="kh-lefts"><div class="kh-logo"><b>ฮีโร่จิ๋ว</b><span>ผจญภัย 3 เกาะ</span></div>
        <button class="kb kh-dressb" data-a="hero" aria-label="ห้องแต่งตัว แลกชุดด้วยดาว"><span class="hg">${IC.hanger}</span><b>แต่งตัว</b><span class="cn">${IC.star}<i>${o.coins}</i></span></button>
        <button class="kb kh-yardb" data-a="yard" aria-label="ลานเล่นกับเพื่อนสัตว์"><img src="assets/yard/egg_pink.webp" alt=""><b>ลานเล่น</b></button></div>
        <div class="kh-tools"><button class="kb ic" data-a="prog" aria-label="ดูผลการเรียน">${IC.chart}</button><button class="kb ic" data-a="gfx" aria-label="ความละเอียดภาพ">${IC.gear}</button><button class="kb ic" data-a="mute" aria-label="เปิดปิดเสียง">${Sfx.muted() ? IC.mute : IC.ear}</button><button class="kb ic" data-a="full" aria-label="เต็มจอ">${IC.full}</button></div></div>
      <div class="kh-menu">
        <div class="kh-isles">${Object.keys(o.subjects).map(k => { const S = o.subjects[k], n = (s.done[k] || 0); return `<button class="ki" data-s="${k}" style="--c:${S.color}"><span class="ic">${IC[k]}</span><b>${S.th}</b><span class="st">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">${IC.star}</i>`).join('')}</span></button>`; }).join('')}</div>
        <div class="kh-pals">${IC.star}<b>${s.stars}</b><span>ดาว</span><em>เพื่อนสัตว์ ${s.friends.length} ตัว</em></div>
      </div>`, 'kh-home');
    el.querySelectorAll('.ki').forEach(b => b.onclick = () => o.onPlay(b.dataset.s));
    el.querySelector('[data-a=hero]').onclick = () => o.onHero();
    el.querySelector('[data-a=yard]').onclick = () => { Sfx.play('click'); o.onYard(); };
    el.querySelector('[data-a=prog]').onclick = () => { Sfx.play('click'); o.onProgress(); };
    el.querySelector('[data-a=mute]').onclick = (e) => { o.onMute(); e.currentTarget.innerHTML = Sfx.muted() ? IC.mute : IC.ear; };
    el.querySelector('[data-a=full]').onclick = fsToggle;
    el.querySelector('[data-a=gfx]').onclick = () => { Sfx.play('click'); U.gfx(); };
    return el;
  };

  /* เลือกเพศ: การ์ดภาพตัวละครจริง 2 ใบ (ภาพเรนเดอร์ของโมเดล ไม่ได้วาดด้วยโค้ด) */
  U.gender = function (o) {
    const C = [['m', 'student_m', 'เด็กผู้ชาย'], ['f', 'student_f', 'เด็กผู้หญิง']];
    const el = mount(`<div class="kh-gen"><div class="kh-h">${o.first ? 'สวัสดีจ้ะ หนูเป็นใคร' : 'เลือกตัวละคร'}</div>
      <div class="gs">${C.map(c => `<button class="kb gc${o.pick === c[0] ? ' on' : ''}" data-g="${c[0]}" style="--c:${c[0] === 'm' ? '#2f9bff' : '#ff5fa2'}"><img src="assets/portraits/${c[1]}.webp" alt=""><b>${c[2]}</b></button>`).join('')}</div>
      ${o.first ? '' : '<button class="kb big alt" data-a="x"><span>กลับ</span></button>'}</div>`, 'kh-end kh-genw');
    el.querySelectorAll('.gc').forEach(b => b.onclick = () => o.onPick(b.dataset.g));
    const x = el.querySelector('[data-a=x]'); if (x) x.onclick = () => o.onPick(o.pick);
    return el;
  };
  /* ห้องแต่งตัว: แท็บชิ้นส่วน (ภาพชิ้นที่ใส่อยู่) › ตารางของ › แตะ = ลองใส่ · ปุ่มแลกด้วยดาวด้านล่าง */
  U.shop = function (o) {
    let tab = o.tab, sel = null;
    const el = mount(`<button class="kb ic kh-back" data-a="x" aria-label="กลับหน้าบ้าน">${IC.back}</button>
      <div class="kh-coins" aria-label="ดาวที่ใช้ได้">${IC.star}<b></b></div>
      <div class="kh-shop"><div class="sh-top"><button class="kb sh-gen" data-a="gen" aria-label="เปลี่ยนชาย/หญิง" style="--c:${o.gender === 'f' ? '#ff5fa2' : '#2f9bff'}"><img src="assets/portraits/${o.gender === 'f' ? 'student_f' : 'student_m'}.webp" alt=""><span>ชาย/หญิง</span></button>
        <div class="sh-tabs" role="tablist"></div></div>
        <div class="sh-grid"></div>
        <div class="sh-buy" hidden><button class="kb big" data-a="buy"></button></div></div>`, 'kh-dress');
    const tabs = el.querySelector('.sh-tabs'), grid = el.querySelector('.sh-grid'), buy = el.querySelector('.sh-buy'), bb = buy.querySelector('button');
    const coin = () => { el.querySelector('.kh-coins b').textContent = o.coins(); };
    const thumb = (it) => it.id === 'none' ? `<span class="no">${IC.none}</span>` : `<img src="${it.thumb}" alt="" loading="lazy" onerror="${it.fb ? `if(!this.dataset.f){this.dataset.f=1;this.src='${it.fb}'}else ` : ''}this.style.visibility='hidden'">`;
    const drawTabs = () => { tabs.innerHTML = o.slots.map(s => `<button class="st${s.id === tab ? ' on' : ''}" data-s="${s.id}" role="tab">${s.thumb ? `<img src="${s.thumb}" alt="" loading="lazy"${s.off ? ' class="off"' : ''}>` : ''}<b>${s.th}</b></button>`).join('');
      tabs.querySelectorAll('.st').forEach(b => b.onclick = async () => { if (b.dataset.s === tab) return; Sfx.play('click'); tab = b.dataset.s; sel = null; buy.hidden = true; drawTabs(); drawGrid(); await o.onTab(tab); }); };
    const drawGrid = () => { const L = o.items(tab);
      grid.innerHTML = L.map((it, i) => `<button class="si${it.on ? ' on' : ''}${sel && sel.id === it.id ? ' sel' : ''}${it.own ? ' own' : ''}" data-i="${i}" aria-label="${it.th}">${thumb(it)}
        <span class="pr">${it.on ? IC.check + 'ใส่อยู่' : it.own ? (it.price ? 'มีแล้ว' : 'ฟรี') : IC.star + it.price}</span></button>`).join('');
      grid.querySelectorAll('.si').forEach(b => b.onclick = async () => { const it = L[+b.dataset.i]; grid.querySelectorAll('.si').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
        const r = await o.onTap(it); if (r === 'worn') { sel = null; buy.hidden = true; return; }
        sel = it; buy.hidden = false; const can = r === 'buy'; bb.className = 'kb big' + (can ? '' : ' alt need');
        bb.innerHTML = can ? `<span>แลกเลย</span>${IC.star}<span>${it.price}</span>` : `<span>ดาวยังไม่พอ ขาดอีก</span>${IC.star}<span>${it.price - o.coins()}</span>`; if (!can) o.onNeed(); }); };
    bb.onclick = async () => { if (!sel) return; const ok = await o.onBuy(sel); if (ok) { sel = null; buy.hidden = true; } };
    el.querySelector('[data-a=x]').onclick = () => o.onClose();
    el.querySelector('[data-a=gen]').onclick = () => { Sfx.play('click'); o.onGender(); };
    coin(); drawTabs(); drawGrid();
    return { refresh: () => { coin(); drawGrid(); } };
  };

  /* ตั้งความละเอียดภาพ: 3 ระดับ เปลี่ยนแล้วเปิดเกมใหม่ให้เอง (หญ้า เงา และผิวตัวละครสร้างตอนเปิดเกม) */
  U.gfx = function () {
    if (document.querySelector('.kh-pop')) return;
    const G = [['low', 'เร็ว', 'ภาพเบา ลื่นที่สุด เหมาะกับมือถือและเครื่องช้า'], ['high', 'สวย', 'ภาพคมขึ้น มีเงา หญ้าเยอะขึ้น'], ['ultra', 'สวยที่สุด', 'ภาพคมที่สุด เหมาะกับเครื่องแรง']];
    const el = mount(`<div class="kh-card"><div class="kh-h">ความละเอียดภาพ</div>
      <div class="kh-gfx">${G.map(g => `<button class="kq${Engine.gfx === g[0] ? ' on' : ''}" data-g="${g[0]}"><b>${g[1]}</b><span>${g[2]}</span></button>`).join('')}</div>
      <p class="kh-note">เปลี่ยนแล้วเกมจะเปิดใหม่ 1 ครั้ง ดาวและเพื่อนไม่หาย</p>
      <button class="kb big alt" data-a="x"><span>ปิด</span></button></div>`, 'kh-end kh-pop');
    el.querySelector('[data-a=x]').onclick = () => { Sfx.play('click'); el.remove(); };
    el.querySelectorAll('.kq').forEach(b => b.onclick = () => { if (b.dataset.g === Engine.gfx) { el.remove(); return; } Engine.setGfx(b.dataset.g); location.reload(); });
  };

  /* แถบระหว่างเล่น: 3 ขั้นของบทเรียน ขั้นละ 3 ดาว · คืน { stim(q), star(n), phase(i) } */
  U.hud = function (o) {
    U.clear();
    const el = mount(`
      <button class="kb ic kh-back" aria-label="กลับแผนที่">${IC.back}</button>
      <div class="kh-steps">${(o.steps || ['รู้จัก', 'ฝึกด้วยกัน', 'ทำเอง']).map((t, i) => `<span class="ks" data-p="${i}"><em>${t}</em><span class="kh-stars">${`<i>${IC.star}</i>`.repeat(o.per || 3)}</span></span>`).join('')}</div>
      <button class="kb ic kh-ear" aria-label="ฟังอีกครั้ง">${IC.ear}</button>
      <div class="kh-stim" hidden></div>`, 'kh-hud');
    el.querySelector('.kh-back').onclick = o.onBack; el.querySelector('.kh-ear').onclick = o.onReplay;
    const st = el.querySelector('.kh-stim'), stars = [...el.querySelectorAll('.kh-stars i')];
    // ย่อแผงโจทย์ให้พอดีช่องว่างเหนือป้ายบนรถไฟเสมอ (ไม่ทับป้ายทุกขนาดจอ)
    const fit = () => { if (!el.isConnected) return; requestAnimationFrame(fit);
      const hb = !st.hidden && innerHeight <= 520 && st.classList.contains('hear') && st.firstElementChild; Kid.cardMin(hb ? hb.getBoundingClientRect().bottom + 6 : 0);
      if (st.hidden) return;
      // 10 ธ.ค. 69 ครูแจ้ง "โจทย์เล็กเกินไป" (มือถือแนวนอน โจทย์เป็นป้ายเล็กมุมซ้ายบน): จอแนวนอนทุกขนาด › โจทย์เป็นแผงใหญ่ซ้ายของช่องคำตอบ ขยายเต็มช่องว่าง (ทับตัวละครได้)
      const short = innerWidth > innerHeight * 1.25 && !/\bhear\b/.test(st.className) && !document.querySelector('.kh-bub');
      if (short && !st.classList.contains('side')) st.classList.add('side', 'auto'); else if (!short && st.classList.contains('auto')) st.classList.remove('side', 'auto');
      // 10 ธ.ค. 69 รอบ 2: โจทย์ตั้งบวกลบ/แผ่นแท่งก้อน สูงเกินช่องเหนือป้าย › วางเป็นแผงข้างซ้าย ย่อให้พอดีช่องซ้ายของป้าย
      if (st.classList.contains('side')) { const b = Kid.cardBox(), r = st.getBoundingClientRect(), k0 = parseFloat(st.style.getPropertyValue('--k')) || 1, w = r.width / k0, h = r.height / k0;
        const big = short, kw = (Math.min(b.left, innerWidth) - r.left - 14) / w, kh = ((big ? innerHeight - 12 : innerHeight * 0.74) - r.top) / h;
        st.style.setProperty('--k', Math.max(0.4, Math.min(big ? 5 : 1, kw, kh)).toFixed(3)); return; }
      const top = st.offsetTop, h = st.offsetHeight, gap = Kid.cardTop() - top - 8; st.style.setProperty('--k', (h > 0 && gap < h ? Math.max(0.35, gap / h) : 1).toFixed(3)); };
    requestAnimationFrame(fit);
    const objs = (n, obj, set, gone) => Array.from({ length: n }, (_, i) => `<img class="${i >= n - (gone || 0) ? 'gone' : ''}" alt="" draggable="false" src="assets/pic/${set}/${obj}.webp">`).join('');
    return {
      stim(q) {
        const s = q && q.stim;
        // 10 ธ.ค. 69 ผลตรวจ UX: ข้อฟังอย่างเดียวเดิมไม่มีอะไรบนจอ › ปุ่มลำโพงใหญ่ "ฟังโจทย์" (ครูกดให้ทั้งห้องฟังซ้ำได้)
        if (!s && q && q.opts) { st.hidden = false; st.className = 'kh-stim hear'; st.innerHTML = `<button class="kb hearb" aria-label="ฟังโจทย์อีกครั้ง">${IC.ear}<b>ฟังแล้วแตะ</b></button>`; st.querySelector('.hearb').onclick = o.onReplay; return; }
        if (!s) { st.hidden = true; return; }
        st.hidden = false; st.className = 'kh-stim' + (q.read ? ' rd' : '');
        if (s.sum) { const [a, op, b] = s.sum; st.classList.add('sum');
          st.innerHTML = op === '+' ? `<span class="grp">${objs(a, s.obj, q.set)}</span><b>+</b><span class="grp">${objs(b, s.obj, q.set)}</span><b>= ?</b>` : `<span class="grp">${objs(a, s.obj, q.set, b)}</span><b>= ?</b>`;
          st.insertAdjacentHTML('afterbegin', `<em>${a} ${op === '+' ? '+' : '−'} ${b}</em>`); }
        else if (s.pic) { st.classList.add('pics', 'side'); st.innerHTML = `<img alt="" draggable="false" src="assets/pic/${q.set}/${s.pic}.webp">`; }
        else if (s.mix) { st.classList.add('mixs', 'side'); st.innerHTML = Kid.faceHTML({ mix: s.mix }, q.set) + '<b>= ?</b>'; }
        else if (s.pv) { st.classList.add('pvs', 'side'); st.innerHTML = Kid.pvHTML(s.pv); }
        else if (s.col) { st.classList.add('cols', 'side'); st.innerHTML = Kid.colHTML({ col: s.col, q: 1 }); }
        else if (s.n) { st.classList.add('cnt'); st.innerHTML = `<span class="grp n${s.n > 5 ? 'b' : 'a'}">${objs(s.n, s.obj, q.set)}</span>`; }
        else if (s.build) { st.classList.add('gl', 'bld'); if (s.fill) st.classList.add('fill');
          st.innerHTML = `<img alt="" draggable="false" src="assets/pic/${q.set}/${s.img}.webp"><b>${s.build.map(p => p[1] === 'slot' ? '<span class="slot"></span>' : `<span class="p${p[1]}">${Vfx.esc(p[0])}</span>`).join('')}</b>`; }
        else { st.classList.add('gl'); if (s.small) st.classList.add('sm'); if (s.sen) st.classList.add('sen'); st.innerHTML = `<b>${s.parts ? Kid.partsHTML(s.parts) : s.sen ? Kid.senHTML(s.g) : Vfx.esc(s.g)}</b>`; if (q.read) st.insertAdjacentHTML('afterbegin', '<i class="rdtag">อ่านเอง</i>'); }
      },
      star(n) { stars.forEach((x, i) => { if (i < n && !x.classList.contains('on')) { x.classList.add('on'); } }); },
      phase(p) { p -= o.shift || 0; el.querySelectorAll('.ks').forEach((x, i) => { x.classList.toggle('on', i === p); x.classList.toggle('done', i < p); }); }
    };
  };

  /* แผนที่บทเรียน: ปุ่มกลับบ้าน ชื่อเกาะ ปุ่มหน้าแผนที่ ‹ › และปุ่มฟังคำแนะนำ · ตัวบทเป็นปุ่มบนทางหินที่ Kid วางให้ */
  U.mapHud = function (o) {
    U.clear();
    const el = mount(`<button class="kb ic kh-back" aria-label="กลับบ้าน">${IC.home}</button>
      <div class="km-title" style="--c:${o.color}"><span class="ic">${IC[o.subj]}</span><b>${Vfx.esc(o.title)}</b><em>${Vfx.esc(o.island || '')}</em><i class="km-tp"></i></div>
      <button class="kb ic kh-ear" aria-label="ฟังอีกครั้ง">${IC.ear}</button>
      <button class="kb ic km-pg prev" aria-label="หน้าก่อน">${IC.back}</button><button class="kb ic km-pg nxt" aria-label="หน้าถัดไป">${IC.go}</button>
      <div class="km-pgn"></div>`, 'kh-hud kh-maphud');
    el.querySelector('.kh-back').onclick = o.onBack; el.querySelector('.kh-ear').onclick = o.onHelp;
    const pv = el.querySelector('.prev'), nx = el.querySelector('.nxt'), pn = el.querySelector('.km-pgn');
    pv.onclick = () => o.onPage(-1); nx.onclick = () => o.onPage(1);
    const tp = el.querySelector('.km-tp');
    return { page(p, n, ts) { tp.textContent = ts && ts.length ? ts.slice(0, 2).join(' · ') + (ts.length > 2 ? ' …' : '') : ''; pv.hidden = p <= 0; nx.hidden = p >= n - 1; pn.innerHTML = n > 1 ? Array.from({ length: n }, (_, i) => `<i class="${i === p ? 'on' : ''}"></i>`).join('') : ''; } };
  };
  /* เลือกเรื่องของเกาะ: การ์ดเรื่องเรียงตามลำดับการเรียน (ลำดับ ภาพ ชื่อ ความคืบหน้า) · เรื่องที่ควรเรียนต่อเต้นเรียก */
  U.topics = function (o) {
    U.clear();
    const el = mount(`<button class="kb ic kh-back" aria-label="กลับบ้าน">${IC.home}</button>
      <div class="km-title kt-title" style="--c:${o.color}"><span class="ic">${IC[o.subj]}</span><b>${Vfx.esc(o.title)}</b><em>เลือกเรื่อง</em></div>
      <div class="kt-grid" style="--c:${o.color}">${o.topics.map(t => `<button class="kb kt${t.i === o.rec ? ' rec' : ''}${t.done >= t.count ? ' full' : ''}" data-t="${t.i}">
        <b class="no">${t.i + 1}</b><span class="pv kf">${t.face}</span><b class="nm">${Vfx.esc(t.name)}</b>
        <span class="pg"><i style="width:${Math.round(t.done / t.count * 100)}%"></i></span><span class="ct">${t.done >= t.count ? IC.star + ' ครบแล้ว' : t.done + ' จาก ' + t.count + ' บท'}</span>${t.i === o.rec ? '<em class="go">เรียนต่อ</em>' : ''}</button>`).join('')}</div>`, 'kh-hud kh-topics');
    el.querySelector('.kh-back').onclick = o.onBack;
    el.querySelectorAll('.kt').forEach(b => b.onclick = () => o.onPick(+b.dataset.t));
    const r = el.querySelector('.kt.rec'); if (r) setTimeout(() => r.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 60);
    return el;
  };
  /* เลือกโหมดของบทที่แตะ: เรียน 3 ขั้น · ฝึกตอบ · มินิเกม 2 แบบ */
  const MI = {
    learn: IC.book, practice: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
    write: svg('<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13.5 6.5l4 4"/>'),
    bubble: svg('<circle cx="9" cy="14" r="5.5"/><circle cx="17" cy="7" r="3.5"/><path d="M6.8 12.2a2.6 2.6 0 012.4-1.6"/>'),
    match: svg('<rect x="3" y="5" width="8" height="12" rx="2"/><rect x="13" y="7" width="8" height="12" rx="2"/><path d="M7 9.5v3M17 11.5v3"/>')
  };
  U.modes = function (o) {
    document.querySelectorAll('.kh-modes').forEach(x => x.remove());
    const EWN = { spell: ['สะกดคำ', 'ลากตัวอักษรเรียงเป็นคำ'], write: ['เขียนคำ', 'ลากนิ้วเขียนตามรอย'], sent: ['แต่งประโยค', 'ลากคำเรียงเป็นประโยค'], paint: ['ระบายสี', 'ลากสีไประบายภาพ'], sort: ['จัดของ', 'ลากของลงตะกร้าสี'] };
    const M = [o.story ? ['learn', 'อ่านนิทาน', 'อ่านทั้งเรื่อง › ตอบคำถาม'] : o.ew && EWN[o.ew] ? ['learn'].concat(EWN[o.ew]) : ['learn', 'เรียน', 'รู้จัก › ฝึก › ทำเอง'], ['practice', 'ฝึกตอบ', 'ตอบคำถามเลย'], ['bubble', 'ฟองสบู่', 'ยิงเวทใส่ฟองที่ถูก'], ['match', 'จับคู่', 'เปิดการ์ดหาคู่']];
    if (o.ew !== 'write') M.splice(1, 0, ['write', 'หัดเขียน', 'ลากนิ้วเขียนตามรอย']);   // 12 ธ.ค. 69 เขียนได้ตั้งแต่บทแรก
    const el = mount(`<div class="kh-card km-card"><div class="kh-h">บทที่ ${o.L + 1}${o.label ? ` <span class="km-lt">${Vfx.esc(o.label.t)}</span>` : ''}</div>${o.label && o.label.s ? `<div class="km-ls">${Vfx.esc(o.label.s)}</div>` : ''}<div class="km-pv">${o.preview || ''}</div>
      <div class="km-modes n${M.length}">${M.map(m => `<button class="kb km-m ${m[0]}" data-m="${m[0]}"><span class="ic">${MI[m[0]]}</span><b>${m[1]}</b><span>${m[2]}</span></button>`).join('')}</div>
      <button class="kb big alt" data-a="x"><span>ปิด</span></button></div>`, 'kh-end kh-pop kh-modes');
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { Sfx.play('click'); el.remove(); o.onPick(b.dataset.m); });
    el.querySelector('[data-a=x]').onclick = () => { Sfx.play('click'); el.remove(); o.onClose && o.onClose(); };
    el.addEventListener('click', (e) => { if (e.target === el) { Sfx.play('click'); el.remove(); o.onClose && o.onClose(); } });   // แตะพื้นหลังเพื่อปิด
    return el;
  };
  /* จบรอบ */
  U.end = function (o) {
    const el = mount(`<div class="kh-card">
      <div class="kh-big">เก่งมาก!</div>
      <div class="kh-rate">${[1, 2, 3].map(i => `<i class="${i <= o.rate ? 'on' : ''}" style="animation-delay:${i * 0.18}s">${IC.star}</i>`).join('')}</div>
      <div class="kh-learn"><em>วันนี้ได้รู้จัก</em><div>${(o.learned || []).map(f => `<span class="kf${f.g != null && (f.img || f.cnt) ? ' mix' : ''}">${Kid.faceHTML(f, o.set)}</span>`).join('')}</div></div>
      <p class="kh-fr">${o.friendId ? `<img src="assets/portraits/mon_${o.friendId}.webp" alt="" onerror="this.remove()">` : ''}<span>${o.newFriend ? 'ได้เพื่อนใหม่ ' + Vfx.esc(o.friendName) : 'เรียนกับ ' + Vfx.esc(o.friendName) + ' อีกแล้ว'}</span></p>${o.sticker ? `<p class="kh-stk"><img src="assets/book/st/${o.sticker}.webp" alt=""><span>ได้สติกเกอร์ใหม่ ไปแปะในสมุดสะสมที่ลานเล่นนะ</span></p>` : ''}
      <div class="kh-row"><button class="kb big alt" data-a="home">${o.mapBtn ? IC.back : IC.home}<span>${o.mapBtn ? 'แผนที่' : 'กลับบ้าน'}</span></button>${o.onNext ? `<button class="kb big alt" data-a="again">${IC.again}<span>เล่นอีก</span></button><button class="kb big nextl" data-a="next"><span>บทต่อไป</span>${IC.go}</button>` : ''}${o.onStory ? `<button class="kb big story" data-a="story">${IC.book}<span>อ่านนิทาน</span></button>` : ''}<button class="kb big" data-a="again">${IC.again}<span>เล่นอีก</span></button></div></div>`, 'kh-end');
    if (o.onNext) { const ag = el.querySelectorAll('[data-a=again]'); if (ag.length > 1) ag[ag.length - 1].remove(); el.querySelector('[data-a=next]').onclick = o.onNext; }   // บทต่อไปเป็นปุ่มหลัก เล่นอีกเป็นปุ่มรอง
    el.querySelector('[data-a=home]').onclick = o.onHome; el.querySelector('[data-a=again]').onclick = o.onAgain;
    if (o.onStory) el.querySelector('[data-a=story]').onclick = o.onStory;
    return el;
  };
  /* นิทานท้ายบท: o = { story:{id,title,pages[]}, say(seq), onDone(), onClose() } · ครูอ่านทีละคำ (คำเด้งตามเสียง) แตะคำเพื่อฟังซ้ำ */
  U.story = function (o) {
    const S = o.story, rv = (x) => 'read/' + x; let p = 0, ended = false;
    const el = mount(`<div class="kh-book">
      <div class="kb-head"><b>${Vfx.esc(S.title)}</b><span class="kb-dots">${S.pages.map(() => '<i></i>').join('')}<i class="end"></i></span></div>
      <div class="kb-page"><img class="kb-pic" alt="" draggable="false"><div class="kb-txt"><b class="sen"></b></div></div>
      <div class="kb-bar"><button class="kb ic" data-a="prev" aria-label="หน้าก่อน">${IC.back}</button><button class="kb ic" data-a="ear" aria-label="ฟังอีกครั้ง">${IC.ear}</button><button class="kb ic go" data-a="next" aria-label="หน้าต่อไป">${IC.go}</button></div>
      <div class="kb-end" hidden><div class="kh-big">อ่านจบแล้ว!</div><div class="kh-rate">${[1, 2, 3].map(i => `<i class="on" style="animation-delay:${i * 0.18}s">${IC.star}</i>`).join('')}</div>
        <div class="kh-row">${o.quiz ? `<button class="kb big alt" data-a="re">${IC.again}<span>อ่านอีกครั้ง</span></button><button class="kb big nextl" data-a="close">${IC.go}<span>ตอบคำถาม</span></button>` : `<button class="kb big alt" data-a="close">${IC.home}<span>กลับ</span></button><button class="kb big" data-a="re">${IC.again}<span>อ่านอีกครั้ง</span></button>`}</div></div>
      <button class="kb ic kb-x" data-a="x" aria-label="ปิดนิทาน">${IC.home}</button></div>`, 'kh-bookwrap');
    const img = el.querySelector('.kb-pic'), txt = el.querySelector('.kb-txt b'), dots = [...el.querySelectorAll('.kb-dots i')], end = el.querySelector('.kb-end'), pg = el.querySelector('.kb-page'), bar = el.querySelector('.kb-bar');
    const readPage = (first) => { Kid.scope(txt); const ws = S.pages[p].split(' '); const seq = [].concat(...ws.map((w, i) => i ? [380, rv('w_' + w)] : [rv('w_' + w)]), [600, rv(`st_${S.id}_${p + 1}`)]); o.say(first ? [rv('p_story'), 400, rv(`st_${S.id}_t`), 700].concat(seq) : seq); };
    const show = (first) => {
      ended = p >= S.pages.length; end.hidden = !ended; pg.hidden = ended; bar.hidden = ended;
      dots.forEach((d, i) => d.classList.toggle('on', i === p)); dots.forEach((d, i) => d.classList.toggle('done', i < p));
      if (ended) { Kid.scope(null); o.say([rv('p_story_end')]); Sfx.play('win'); o.onDone && o.onDone(); return; }
      img.src = `assets/pic/read/st_${S.id}_${p + 1}.webp`; txt.innerHTML = Kid.senHTML(S.pages[p]);
      txt.querySelectorAll('.kw').forEach(k => k.onclick = () => { Kid.scope(txt); o.say([rv('w_' + k.dataset.w)]); });
      el.querySelector('[data-a=prev]').disabled = p === 0; pg.classList.remove('turn'); void pg.offsetWidth; pg.classList.add('turn');
      readPage(first);
    };
    el.querySelector('[data-a=prev]').onclick = () => { if (p > 0) { Sfx.play('click'); p--; show(); } };
    el.querySelector('[data-a=next]').onclick = () => { Sfx.play('click'); p++; show(); };
    el.querySelector('[data-a=ear]').onclick = () => readPage();
    el.querySelector('[data-a=re]').onclick = () => { Sfx.play('click'); p = 0; show(true); };
    const close = () => { Voice.stop(); Kid.scope(null); el.remove(); o.onClose && o.onClose(); };
    el.querySelector('[data-a=x]').onclick = close; el.querySelector('[data-a=close]').onclick = close;
    S.pages.forEach((_, i) => { const im = new Image(); im.src = `assets/pic/read/st_${S.id}_${i + 1}.webp`; });
    show(true);
    return el;
  };

  /* ผลการเรียน (สำหรับครูและผู้ปกครอง เก็บในเครื่องนี้เท่านั้น ไม่ส่งออก): o = { grade, rows:[{th,color,g,n,rate,learned[],set}], stories:[{id,title,g,read}], onStory(id), onClose() } */
  U.progress = function (o) {
    if (document.querySelector('.kh-prog')) return;
    const el = mount(`<div class="kh-card kp-card"><div class="kh-h">ผลการเรียน</div>
      <p class="kh-note">สำหรับครูและผู้ปกครอง · ข้อมูลเก็บในเครื่องนี้เท่านั้น</p>
      <div class="kp-list">${o.rows.map(r => `<div class="kp-row" style="--c:${r.color}"><div class="kp-t"><b>${Vfx.esc(r.th)}</b><span>เรียนแล้ว ${r.n} จาก ${r.total} บท</span><span class="kp-st">${[1, 2, 3].map(i => `<i class="${i <= r.rate ? 'on' : ''}">${IC.star}</i>`).join('')}</span></div>
        <div class="kp-tp">${r.topics.map(t => `<span class="${t.done >= t.count ? 'full' : t.done ? 'part' : ''}">${Vfx.esc(t.name)} <b>${t.done} จาก ${t.count}</b></span>`).join('')}</div>
        <div class="kp-f">${r.learned.length ? r.learned.map(f => `<span class="kf${f.g != null && (f.img || f.cnt) ? ' mix' : ''}">${Kid.faceHTML(f, f._set || r.set)}</span>`).join('') : '<em>ยังไม่ได้เริ่ม</em>'}</div></div>`).join('')}</div>
      ${o.stories.length ? `<div class="kh-h sm">นิทาน</div><div class="kp-books">${o.stories.map(s => `<button class="kb kp-book${s.read ? ' read' : ''}" data-s="${s.id}">${IC.book}<span>${Vfx.esc(s.title)}</span>${s.read ? `<i>${IC.star}</i>` : ''}</button>`).join('')}</div>` : ''}
      <button class="kb big alt" data-a="x"><span>ปิด</span></button></div>`, 'kh-end kh-pop kh-prog');
    el.querySelector('[data-a=x]').onclick = () => { Sfx.play('click'); el.remove(); o.onClose && o.onClose(); };
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { Sfx.play('click'); el.remove(); o.onStory(b.dataset.s); });
  };
  U.busy = (on) => { let b = document.querySelector('.kh-busy'); if (on && !b) { b = document.createElement('div'); b.className = 'kh-busy'; b.innerHTML = '<i></i><i></i><i></i>'; document.body.appendChild(b); } else if (!on && b) b.remove(); };
  return U;
})();

/* ---- 86-yard.js ---- */
/* ===== ลานเล่นกับเพื่อนสัตว์ (10 ธ.ค. 69 ครูสั่ง) =====
   เอาตัวละครที่แต่งตัวแล้วมาเล่นกับเพื่อนสัตว์ 6 เกม ทุกเกมมีคำสั่งเสียงให้ทำตาม (ฟัง › คิด › ทำ) และเล่นต่อเนื่อง
   ให้อาหาร (นับจำนวน + ชื่ออาหาร) · อาบน้ำ (ทำตามลำดับขั้น) · ทำอาหาร (ทำตามสูตรทีละขั้น) · ผสมสี (แม่สี) · ระบายสี (ฟังสีและตำแหน่ง) · ไข่สุ่ม (ใช้ดาวแลก ได้เพื่อนใหม่)
   Yard.open(ctx) ctx = { hero, save, store, coins(), spend(n), earn(n), onHome() } */
const Yard = (() => {
  const Y = {}, R = 'read/';
  let C = null, el = null, alive = 0;
  const IC = () => KUI.IC;
  const ui = () => document.getElementById('ui');
  const say = (seq) => Voice.say('thai', seq.map(x => typeof x === 'number' || String(x).includes('/') ? x : R + x));
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const rnd = (n) => Math.floor(Math.random() * n), shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const PIC = (k) => k.includes('/') ? 'assets/pic/' + k + '.webp' : 'assets/yard/' + k + '.webp';
  const FOOD = ['banana', 'apple', 'orange', 'egg', 'ice_cream', 'milk'];
  const COL = { red: ['แดง', '#ff4d4d'], yellow: ['เหลือง', '#ffd23f'], blue: ['น้ำเงิน', '#2f7bff'], green: ['เขียว', '#3fbf5f'], orange: ['ส้ม', '#ff9a2e'], purple: ['ม่วง', '#9b5cff'], pink: ['ชมพู', '#ff8fc0'], brown: ['น้ำตาล', '#9a6236'] };
  const pill = (c) => `<i class="cname">${COL[c][0]}</i>`;
  const mount = (html, cls) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; ui().appendChild(d); return d; };
  const happy = (n) => { const id = C.mon(); C.save.pet = C.save.pet || {}; C.save.pet[id] = (C.save.pet[id] || 0) + (n || 1); C.store(); };
  /* ของบินจากปุ่มไปหาเพื่อน */
  function fly(img, from, who) {
    const r = from.getBoundingClientRect(), to = Kid.yardPt(who || 'mon'), f = document.createElement('img'); f.src = img; f.className = 'ky-fly'; f.alt = '';
    f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = (r.top + r.height / 2) + 'px'; document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.left = to.x + 'px'; f.style.top = to.y + 'px'; f.style.transform = 'translate(-50%,-50%) scale(.35)'; f.style.opacity = '0.2'; }));
    return wait(650).then(() => f.remove());
  }
  /* ---------- หน้าหลักของลาน ---------- */
  const GAMES = [['feed', 'ให้อาหาร', 'abc/banana'], ['bath', 'อาบน้ำ', 'soap'], ['cook', 'ทำอาหาร', 'sandwich'], ['mix', 'ผสมสี', ''], ['paint', 'ระบายสี', ''], ['code', 'เขียนโค้ด', ''], ['jig', 'จิ๊กซอว์', ''], ['book', 'สมุดสะสม', ''], ['egg', 'ไข่สุ่ม', 'egg_gold']];
  Y.open = async function (ctx) {
    C = ctx; alive++; KUI.clear(); KUI.busy(true);
    const own = C.save.friends.length ? C.save.friends : [Friends.LIST[0].id];
    if (!C.save.friends.length) { C.save.friends.push(own[0]); C.store(); }
    if (!C.save.yardMon || own.indexOf(C.save.yardMon) < 0) C.save.yardMon = own[own.length - 1];
    C.mon = () => C.save.yardMon;
    try { await Kid.yard({ place: 'park', hero: C.hero, mon: C.save.yardMon }); } finally { KUI.busy(false); }
    hub(true);
  };
  function hub(first) {
    if (el) el.remove(); Voice.stop(); Kid.codeEnd && Kid.codeEnd();
    const own = C.save.friends, pet = (C.save.pet || {})[C.mon()] || 0;
    el = mount(`<button class="kb ic kh-back" aria-label="กลับบ้าน">${IC().home}</button>
      <div class="ky-coins">${IC().star}<b>${C.coins()}</b></div>
      <div class="ky-pals" role="group" aria-label="เลือกเพื่อน">${own.map(id => `<button class="kb ky-pal${id === C.mon() ? ' on' : ''}" data-m="${id}" aria-label="${Vfx.esc((Friends.ALL.find(f => f.id === id) || {}).th || '')}"><img src="assets/portraits/mon_${id}.webp" alt=""></button>`).join('')}</div>
      <div class="ky-heart"><img src="assets/yard/heart.webp" alt=""><b>${pet}</b></div>
      <div class="ky-games">${GAMES.map(g => `<button class="kb ky-g ky-${g[0]}" data-g="${g[0]}">${g[2] ? `<img src="${PIC(g[2])}" alt="">` : `<span class="ky-ico ${g[0]}"></span>`}<b>${g[1]}</b>${g[0] === 'egg' ? `<em>${IC().star}${EGG_P}</em>` : ''}</button>`).join('')}</div>`, 'kh-hud ky-hub');
    el.querySelector('.kh-back').onclick = () => { Sfx.play('click'); alive++; Voice.stop(); el.remove(); el = null; Kid.yardOff(); C.onHome(); };
    el.querySelectorAll('.ky-pal').forEach(b => b.onclick = async () => { Sfx.play('click'); C.save.yardMon = b.dataset.m; C.store(); await Kid.yardMon(b.dataset.m); hub(); });
    el.querySelectorAll('.ky-g').forEach(b => b.onclick = () => { Sfx.play('click'); el.remove(); el = null; const g = b.dataset.g; run(g); });
    if (first) say(['y_hello']);
  }
  async function run(g) {
    const my = ++alive; let ok = false;
    try { ok = await ({ feed, bath, cook, mix, paint, code, jig, book, egg })[g](() => my === alive); } catch (e) { console.error(e); }
    if (my !== alive) return;
    document.querySelectorAll('.ky-play').forEach(x => x.remove());
    if (ok && g !== 'egg' && g !== 'book') { happy(1); C.earn(1); Kid.yardDo('happy'); await say(['y_good']); }
    if (my === alive) hub();
  }
  /* แผงเกม: หัว (คำสั่ง + ปุ่มฟังซ้ำ) + พื้นที่เล่น + ปุ่มกลับลาน */
  function panel(cls, again) {
    const p = mount(`<button class="kb ic kh-back" aria-label="กลับลานเล่น">${IC().back}</button><button class="kb ic ky-ear" aria-label="ฟังคำสั่งอีกครั้ง">${IC().ear}</button><div class="ky-box ${cls}"></div>`, 'kh-hud ky-play');
    p.querySelector('.kh-back').onclick = () => { Sfx.play('click'); alive++; Voice.stop(); p.remove(); hub(); };
    p.querySelector('.ky-ear').onclick = () => { Sfx.play('click'); again && again(); };
    // 10 ธ.ค. 69 ครูแจ้ง "ส่วนที่ใช้เล่นเล็ก เด็กกดยาก ตัวละครไม่ได้ทำอะไร": ขยายแผงเกมให้เต็มที่ว่าง (ทับตัวละครได้)
    // ให้อาหาร/อาบน้ำ เพื่อนต้องเห็น (ป้อน/ถูคราบที่ตัวเพื่อน) › ขยายได้ถึงครึ่งจอ · เกมเขียนโค้ดใช้กระดาน 3D ไม่ขยาย
    const box = p.querySelector('.ky-box'), half = /ky-(feed|bath)/.test(cls), BIGG = !/ky-code/.test(cls);
    const fitBox = () => { if (!p.isConnected) return; requestAnimationFrame(fitBox); if (!BIGG) return;   // เกมเขียนโค้ดชิดขวาตาม CSS ของมันเอง
      const w = box.offsetWidth, h = box.offsetHeight; if (!w || !h) return;
      const pad = 12, top = (innerHeight <= 480 ? 62 : 80), availH = (half ? innerHeight * (cls.includes('ky-bath') ? 0.46 : 0.56) : innerHeight - top - pad), k = Math.max(0.55, Math.min((innerWidth - 2 * pad) / w, availH / h, 2.4));   // จอแคบย่อได้ (ไม่ล้นจอ)
      const v = k.toFixed(3); if (box.dataset.k !== v) { box.dataset.k = v; box.style.transform = `translateX(-50%) scale(${v})`; box.style.transformOrigin = '50% 100%'; } };   // จัดกลางเอง (แผงกว้างกว่าจอก็ยังอยู่กลาง)
    requestAnimationFrame(fitBox);
    return p;
  }
  const shake = (b) => { b.classList.remove('ky-no'); void b.offsetWidth; b.classList.add('ky-no'); };

  /* ---------- 1) ให้อาหาร: ฟองความคิดบอกอาหาร + จำนวน › หยิบใส่จานให้ครบ › ป้อน ---------- */
  async function feed(live) {
    for (let round = 0; round < 3 && live(); round++) {
      const f = FOOD[rnd(FOOD.length)], n = 1 + rnd(5), opts = shuf([f].concat(shuf(FOOD.filter(x => x !== f)).slice(0, 3)));
      let got = 0, done = null; const fin = new Promise(r => { done = r; });
      const ask = () => say(['y_want', 'y_f_' + f, 'num/n' + n, 'y_pcs']);
      const p = panel('ky-feed', ask), box = p.querySelector('.ky-box');
      // 11 ธ.ค. 69 ครูแจ้ง UI งง: ป้ายสั่งอาหารเคยลอยทับการ์ด เลข 0 ลอยไม่รู้นับอะไร ปุ่มป้อนจางเหมือนกดไม่ได้
      // › ป้ายสั่งอยู่ซ้ายในแผง · ใต้จานมีจุดเท่าจำนวนที่ต้องใส่ (เติมสีทีละจุด) · ปุ่มป้อนโผล่เมื่อครบพร้อมมือชี้
      box.innerHTML = `<div class="ky-think" aria-label="อยากกิน ${n} ชิ้น"><img src="${PIC('abc/' + f)}" alt=""><b>${n}</b></div>
        <div class="ky-plate"><img class="pl" src="${PIC('plate')}" alt=""><div class="on"></div></div>
        <div class="ky-need">${Array.from({ length: n }, () => '<i></i>').join('')}</div>
        <div class="ky-row ky-foods">${opts.map(o => `<button class="kb ky-food" data-f="${o}"><img src="${PIC('abc/' + o)}" alt=""></button>`).join('')}</div>
        <button class="kb big ky-go" disabled><span>ป้อน</span></button>`;
      const on = box.querySelector('.on'), go = box.querySelector('.ky-go'), need = [...box.querySelectorAll('.ky-need i')];
      const draw = () => { on.innerHTML = Array.from({ length: got }, () => `<img src="${PIC('abc/' + f)}" alt="">`).join(''); need.forEach((d, i) => d.classList.toggle('on', i < got)); go.disabled = got !== n; box.classList.toggle('ready', got === n); box.querySelector('.ky-plate').classList.toggle('full', got === n); if (got === n) Coach.point(go); else Coach.clear(); };
      box.querySelectorAll('.ky-food').forEach(b => b.onclick = () => {
        if (b.dataset.f !== f) { Sfx.play('wrong'); shake(b); Kid.yardDo('no'); say(['y_notthis']); return; }
        if (got >= n) { say(['y_full']); return; }
        got++; Sfx.play('click'); draw(); if (got === n) say(['y_feed']);
      });
      on.onclick = () => { if (got > 0) { got--; draw(); } };
      go.onclick = async () => { go.disabled = true; Kid.yardDo('give'); await fly(PIC('abc/' + f), box.querySelector('.ky-plate')); got = 0; draw(); Kid.yardDo('eat'); Sfx.play('right'); await say(['y_yum']); done(true); };
      ask(); await fin; p.remove();
    }
    return live();
  }
  /* ---------- 2) อาบน้ำ: ถูสบู่ทุกคราบ › ล้างน้ำ › เช็ดตัว (เลือกเครื่องมือตามลำดับ) ---------- */
  async function bath(live) {
    const STEP = [['soap', 'y_soap'], ['shower', 'y_rinse'], ['towel', 'y_towel']];
    let st = 0, done = null; const fin = new Promise(r => { done = r; });
    const p = panel('ky-bath', () => say([STEP[st][1]])), box = p.querySelector('.ky-box');
    // 11 ธ.ค. 69 ครูแจ้ง "งง ไม่รู้ต้องคลิกตรงไหน" (ภาพลำดับขั้นหน้าตาเหมือนปุ่มซ้ำกับปุ่มจริง) › ของกดได้ชุดเดียว เรียงตามลำดับ มีชื่อ
    // ขั้นปัจจุบันเรืองแสง + มือชี้ · ลำดับขั้นเป็นจุดเล็ก 3 จุด (ไม่เหมือนปุ่ม)
    const TTH = { soap: 'สบู่', shower: 'ฝักบัว', towel: 'ผ้าเช็ดตัว' };
    box.innerHTML = `<div class="ky-dots3" aria-hidden="true">${STEP.map(() => '<i></i>').join('')}</div>
      <div class="ky-row ky-tools">${STEP.map(s => `<button class="kb ky-tool" data-t="${s[0]}" aria-label="${TTH[s[0]]}"><img src="${PIC(s[0])}" alt=""><b>${TTH[s[0]]}</b></button>`).join('')}</div>`;
    // คราบเลอะรอบตัวเพื่อน (ตำแหน่งจากจุดบนจอของเพื่อน)
    // 10 ธ.ค. 69 แก้: คราบเคยทับกันบนมือถือ (กดไม่ครบ อาบไม่จบ) และค้างบนจอเมื่อกดกลับ › อยู่ในแผงเกม ขนาดและระยะห่างตามจอ ไม่ทับกัน
    const mud = document.createElement('div'); mud.className = 'ky-mud'; p.appendChild(mud);
    const OFF = [[-1, -0.45], [1, -0.45], [-0.62, 0.75], [0.62, 0.75], [0, -1.25]];
    OFF.forEach(() => { const d = document.createElement('button'); d.className = 'ky-spot'; d.setAttribute('aria-label', 'คราบเลอะ'); mud.appendChild(d); });
    const place = () => { const mp = Kid.yardPt('mon'), D = Math.round(Math.max(60, Math.min(84, Math.min(innerWidth, innerHeight) * 0.15))), R = D * 1.02;
      // เพื่อนตัวบินหรือตัวสูงอยู่ใกล้ขอบบน คราบจุดบนสุดเคยล้นจอจนกดไม่ได้ › เลื่อนทั้งกลุ่มให้อยู่ในจอและเหนือแผงเกม (แผงสูงไม่เกิน 46% ของจอ)
      const cx = Math.min(Math.max(mp.x, R + D / 2 + 6), innerWidth - R - D / 2 - 6), cy = Math.max(Math.min(mp.y, innerHeight * 0.54 - 18 - 0.75 * R - D * 0.41), 1.25 * R + D * 0.41 + 6);
      mud.querySelectorAll('.ky-spot').forEach((d, i) => { d.style.width = D + 'px'; d.style.height = Math.round(D * 0.82) + 'px'; d.style.left = (cx + OFF[i][0] * R) + 'px'; d.style.top = (cy + OFF[i][1] * R) + 'px'; }); };
    place(); addEventListener('resize', place);
    let left = 5, sel = '';
    const mark = () => { box.querySelectorAll('.ky-dots3 i').forEach((s, i) => { s.classList.toggle('now', i === st); s.classList.toggle('ok', i < st); });
      box.querySelectorAll('.ky-tool').forEach((b, i) => { b.classList.toggle('now', i === st && sel !== STEP[st][0]); b.classList.toggle('past', i < st); });
      const t = st < 3 && sel !== STEP[st][0] ? box.querySelector(`.ky-tool[data-t=${STEP[st][0]}]`) : st === 0 ? mud.querySelector('.ky-spot:not(.soap)') : null;
      if (t) Coach.point(t); else Coach.clear(); };
    const soapTool = box.querySelector('.ky-tool[data-t=soap]');
    const rub = (d) => {
      if (st !== 0 || sel !== 'soap') { shake(soapTool); say([st === 0 ? 'y_soap' : 'y_order']); return; }
      if (d.classList.contains('soap')) return; d.classList.add('soap'); Sfx.play('click'); left--;
      if (!left) { st = 1; mark(); say(['y_rinse']); } else mark();
    };
    mud.querySelectorAll('.ky-spot').forEach(d => d.onclick = () => rub(d));
    // ลากนิ้วถูไปบนคราบก็ได้ (เหมือนถูสบู่จริง)
    let down = false;
    const mv = (e) => { if (!down || sel !== 'soap' || st !== 0) return; const t = document.elementFromPoint(e.clientX, e.clientY); if (t && t.classList && t.classList.contains('ky-spot') && !t.classList.contains('soap')) rub(t); };
    mud.addEventListener('pointerdown', (e) => { down = true; try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { } });
    addEventListener('pointerup', () => { down = false; }); addEventListener('pointermove', mv);
    box.querySelectorAll('.ky-tool').forEach(b => b.onclick = async () => {
      const t = b.dataset.t; if (t !== STEP[st][0]) { Sfx.play('wrong'); shake(b); say(['y_order']); return; }
      box.querySelectorAll('.ky-tool').forEach(x => x.classList.toggle('on', x === b)); sel = t; Sfx.play('click'); mark();
      if (t === 'soap') { say(['y_rub']); mud.classList.add('rub'); return; }
      if (t === 'shower') { Kid.yardDo('wash'); mud.classList.add('rinse'); await wait(900); mud.innerHTML = ''; st = 2; mark(); say(['y_towel']); return; }
      if (t === 'towel') { Kid.yardDo('shine'); st = 3; mark(); Sfx.play('right'); await say(['y_clean']); done(true); }
    });
    mark(); say(['y_bath', 300, 'y_soap']); await fin; Coach.clear(); removeEventListener('resize', place); removeEventListener('pointermove', mv); p.remove(); return live();
  }
  /* ---------- 3) ทำอาหาร: สูตรเป็นภาพเรียงลำดับ › หยิบใส่ทีละอย่าง › (อบ) › ให้เพื่อนกิน ---------- */
  const RECIPE = { sandwich: ['bread', 'friedegg', 'lettuce', 'tomato', 'bread'], pizza: ['dough', 'sauce', 'cheese', 'tomato'], salad: ['abc/banana', 'abc/apple', 'abc/orange'] };
  const ING = (k) => 'y_i_' + k.replace('abc/', '');
  async function cook(live) {
    const rk = Object.keys(RECIPE)[rnd(3)], rc = RECIPE[rk], extra = shuf(['cheese', 'lettuce', 'abc/apple', 'friedegg', 'abc/banana', 'sauce'].filter(x => rc.indexOf(x) < 0)).slice(0, 2);
    let st = 0, done = null; const fin = new Promise(r => { done = r; });
    const p = panel('ky-cook', () => say(['y_put', ING(rc[st] || rc[0])])), box = p.querySelector('.ky-box');
    // 11 ธ.ค. 69 สูตรเป็นแถบกระดาษสูตร (ภาพเล็ก ไม่มีกรอบปุ่ม) แยกจากของที่กดได้ชัด
    box.innerHTML = `<div class="ky-steps ky-recipe" aria-label="สูตร"><em>สูตร</em>${rc.map((k, i) => `<span class="ky-st" data-i="${i}"><img src="${PIC(k)}" alt=""></span>`).join('<i class="ky-ar">›</i>')}</div>
      <div class="ky-dish"><img class="pl" src="${PIC(rk === 'salad' ? 'bowl' : 'plate')}" alt=""><div class="on"></div></div>
      <div class="ky-row">${shuf([...new Set(rc)].concat(extra)).map(k => `<button class="kb ky-ing" data-k="${k}"><img src="${PIC(k)}" alt=""></button>`).join('')}</div>`;
    const on = box.querySelector('.on'), mark = () => box.querySelectorAll('.ky-st').forEach((s, i) => { s.classList.toggle('now', i === st); s.classList.toggle('ok', i < st); });
    mark();
    box.querySelectorAll('.ky-ing').forEach(b => b.onclick = async () => {
      if (st >= rc.length) return;
      if (b.dataset.k !== rc[st]) { Sfx.play('wrong'); shake(b); say(['y_order', 250, 'y_put', ING(rc[st])]); return; }
      Sfx.play('click'); const im = document.createElement('img'); im.src = PIC(rc[st]); im.alt = ''; im.style.setProperty('--i', st); on.appendChild(im); st++; mark();
      if (st < rc.length) { say(['y_put', ING(rc[st])]); return; }
      if (rk === 'pizza') { box.classList.add('bake'); box.querySelector('.ky-dish').insertAdjacentHTML('beforeend', `<img class="ov" src="${PIC('oven')}" alt="">`); await say(['y_oven']); await wait(1200); box.classList.remove('bake'); box.querySelector('.ov').remove(); }
      on.innerHTML = `<img class="fin" src="${PIC(rk)}" alt="">`; Sfx.play('right'); Kid.yardDo('shine'); say(['y_d_' + rk]);
      box.querySelector('.ky-dish').classList.add('tap'); box.querySelector('.ky-dish').onclick = async () => { box.querySelector('.ky-dish').onclick = null; Kid.yardDo('give'); await fly(PIC(rk), box.querySelector('.ky-dish')); on.innerHTML = ''; Kid.yardDo('eat'); await say(['y_yum']); done(true); };
    });
    say(['y_cook', 300, 'y_put', ING(rc[0])]); await fin; p.remove(); return live();
  }
  /* ---------- 4) ผสมสี: แม่สี 3 ถัง เทลงชามทีละ 2 ถัง ให้ได้สีที่ต้องการ ---------- */
  const MIXR = { 'red+yellow': 'orange', 'blue+yellow': 'green', 'blue+red': 'purple' };
  async function mix(live) {
    const goals = shuf(['orange', 'green', 'purple']);
    for (let r = 0; r < 3 && live(); r++) {
      const goal = goals[r]; let pour = [], miss = 0, done = null; const fin = new Promise(z => { done = z; });
      const p = panel('ky-mix', () => say(['y_mk_' + goal])), box = p.querySelector('.ky-box');
      box.innerHTML = `<div class="ky-goal"><span class="sw" style="--c:${COL[goal][1]}"></span>${pill(goal)}</div>
        <div class="ky-bowl"><span class="mx"></span><span class="a"></span><span class="b"></span></div>
        <div class="ky-row">${['red', 'yellow', 'blue'].map(c => `<button class="kb ky-can" data-c="${c}" style="--c:${COL[c][1]}"><span class="pt"></span>${pill(c)}</button>`).join('')}</div>`;
      const bowl = box.querySelector('.ky-bowl'), mx = bowl.querySelector('.mx');
      const show = () => { bowl.querySelector('.a').style.background = pour[0] ? COL[pour[0]][1] : ''; bowl.querySelector('.b').style.background = pour[1] ? COL[pour[1]][1] : ''; };
      box.querySelectorAll('.ky-can').forEach(b => b.onclick = async () => {
        if (pour.length >= 2) return; pour.push(b.dataset.c); b.classList.add('pour'); setTimeout(() => b.classList.remove('pour'), 500); Sfx.play('click'); show();
        if (pour.length < 2) return;
        await wait(400); const key = pour.slice().sort().join('+'), res = pour[0] === pour[1] ? pour[0] : MIXR[key];
        mx.style.background = COL[res][1]; bowl.classList.add('mixed'); bowl.setAttribute('data-n', COL[res][0]);
        if (res === goal) { Sfx.play('right'); Kid.yardDo('splash', COL[res][1]); await say(['y_got_' + res]); done(true); return; }
        Sfx.play('wrong'); Kid.yardDo('no'); miss++;
        await say(pour[0] === pour[1] ? ['y_same'] : ['y_got_' + res, 250, 'y_tryagain']); if (miss >= 2) await say(['y_hint_' + goal]);
        pour = []; show(); mx.style.background = ''; bowl.classList.remove('mixed'); bowl.removeAttribute('data-n');
      });
      say(['y_mix', 300, 'y_mk_' + goal]); await fin; await wait(300); p.remove();
    }
    return live();
  }
  /* ---------- 5) ระบายสี: ฟัง "ระบายสี... ที่..." แล้วเลือกสีและแตะตำแหน่งให้ถูก ---------- */
  const S = 'stroke="#1f2a44" stroke-width="5" stroke-linejoin="round"';
  const ART = {
    house: { r: ['roof', 'wall', 'door', 'window', 'sun'], svg: `<circle data-r="sun" cx="330" cy="70" r="42" ${S}/><path data-r="roof" d="M60 190 L200 70 L340 190 Z" ${S}/><rect data-r="wall" x="85" y="190" width="230" height="170" ${S}/><rect data-r="door" x="175" y="260" width="60" height="100" rx="6" ${S}/><rect data-r="window" x="110" y="225" width="48" height="48" ${S}/><rect data-r="window" x="252" y="225" width="48" height="48" ${S}/>` },
    icecream: { r: ['cone', 'low', 'top', 'cherry'], svg: `<path data-r="cone" d="M130 220 L270 220 L200 380 Z" ${S}/><circle data-r="low" cx="200" cy="200" r="78" ${S}/><circle data-r="top" cx="200" cy="120" r="62" ${S}/><circle data-r="cherry" cx="214" cy="46" r="22" ${S}/><path d="M214 26 Q226 6 246 4" fill="none" ${S}/>` },
    car: { r: ['body', 'window', 'wheel'], svg: `<path data-r="body" d="M40 270 L60 200 L120 190 L165 130 L275 130 L320 195 L365 210 L370 270 Z" ${S}/><path data-r="window" d="M178 145 L262 145 L295 192 L150 192 Z" ${S}/><circle data-r="wheel" cx="120" cy="280" r="42" ${S}/><circle data-r="wheel" cx="300" cy="280" r="42" ${S}/>` },
    flower: { r: ['petal', 'center', 'leaf', 'pot'], svg: `<path d="M200 190 L200 290" fill="none" ${S}/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse data-r="petal" cx="200" cy="72" rx="34" ry="52" transform="rotate(${a} 200 125)" ${S}/>`).join('')}<circle data-r="center" cx="200" cy="125" r="36" ${S}/><ellipse data-r="leaf" cx="150" cy="240" rx="44" ry="20" transform="rotate(-25 150 240)" ${S}/><ellipse data-r="leaf" cx="250" cy="240" rx="44" ry="20" transform="rotate(25 250 240)" ${S}/><path data-r="pot" d="M120 290 L280 290 L255 385 L145 385 Z" ${S}/>` }
  };
  let artN = 0;
  async function paint(live) {
    const ak = Object.keys(ART)[artN++ % 4], A = ART[ak], cols = shuf(Object.keys(COL)), task = A.r.map((r, i) => [r, cols[i]]);
    let st = 0, sel = '', miss = 0, done = null; const fin = new Promise(z => { done = z; });
    const ask = () => { if (st < task.length) box.dataset.need = task[st].join(':'); return say(['y_paint', 'y_c_' + task[st][1], 'y_at', 'y_r_' + task[st][0]]); };
    const p = panel('ky-paint', ask), box = p.querySelector('.ky-box');
    box.innerHTML = `<div class="ky-art"><svg viewBox="0 0 400 400" fill="#ffffff">${A.svg}</svg></div>
      <div class="ky-cols">${Object.keys(COL).map(c => `<button class="kb ky-pc" data-c="${c}" style="--c:${COL[c][1]}"><span class="dot"></span>${pill(c)}</button>`).join('')}</div>`;
    box.querySelectorAll('.ky-pc').forEach(b => b.onclick = () => { sel = b.dataset.c; Sfx.play('click'); box.querySelectorAll('.ky-pc').forEach(x => x.classList.toggle('on', x === b)); });
    box.querySelectorAll('[data-r]').forEach(sh => sh.addEventListener('click', async () => {
      if (st >= task.length) return; const [r, c] = task[st];
      if (sh.dataset.r !== r) { Sfx.play('wrong'); miss++; await say(['y_wrongr', 250, 'y_paint', 'y_c_' + c, 'y_at', 'y_r_' + r]); if (miss >= 2) box.querySelectorAll(`[data-r="${r}"]`).forEach(x => x.classList.add('hint')); return; }
      if (sel !== c) { Sfx.play('wrong'); say(['y_wrongc', 250, 'y_c_' + c]); box.querySelectorAll('.ky-pc').forEach(x => x.classList.toggle('hint', x.dataset.c === c)); return; }
      box.querySelectorAll(`[data-r="${r}"]`).forEach(x => { x.setAttribute('fill', COL[c][1]); x.classList.remove('hint'); x.classList.add('filled'); });
      box.querySelectorAll('.ky-pc').forEach(x => x.classList.remove('hint')); Sfx.play('right'); st++; miss = 0;
      if (st < task.length) { await wait(350); ask(); return; }
      box.querySelector('.ky-art').classList.add('done'); Kid.yardDo('shine'); await say(['y_pic_done']); done(true);
    }));
    say(['y_paint_intro', 300]).then(() => live() && ask()); await fin; await wait(500); p.remove(); return live();
  }
  /* ---------- 6) เขียนโค้ด (10 ธ.ค. 69 ครูสั่ง): เรียงลูกศรเป็นทางเดิน › กดเดิน › เพื่อนเดินทีละช่องตามลูกศร ไปกินอาหาร
     รอบ 1 ทางตรง · รอบ 2 ต้องเลี้ยว · รอบ 3 มีแอ่งน้ำต้องเดินอ้อม · ผิด 2 ครั้งขึ้นจุดบอกทาง ---------- */
  const CW = 5, CH = 4, DIRS = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] };
  const ARW = (d) => `<svg class="ky-arw ${d}" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 16h14V8l12 12-12 12v-8H8z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`;
  const DTH = { r: 'ขวา', l: 'ซ้าย', u: 'ขึ้น', d: 'ลง' };
  function codeLevel(round) {
    const key = (x, y) => x + ',' + y, inb = (x, y) => x >= 0 && y >= 0 && x < CW && y < CH;
    const bfs = (s, g, wet) => { const prev = { [key(...s)]: null }, q = [s];
      while (q.length) { const [x, y] = q.shift(); if (x === g[0] && y === g[1]) break;
        for (const d of 'rldu') { const nx = x + DIRS[d][0], ny = y + DIRS[d][1], k = key(nx, ny); if (!inb(nx, ny) || wet.has(k) || k in prev) continue; prev[k] = [x, y, d]; q.push([nx, ny]); } }
      if (!(key(...g) in prev)) return null; const path = []; let c = key(...g); while (prev[c]) { const [px, py, d] = prev[c]; path.unshift({ d, x: +c.split(',')[0], y: +c.split(',')[1] }); c = key(px, py); } return path; };
    for (let t = 0; t < 400; t++) {
      const s = [rnd(CW), rnd(CH)], g = [rnd(CW), rnd(CH)], dx = Math.abs(g[0] - s[0]), dy = Math.abs(g[1] - s[1]);
      if (round === 0 && !((dy === 0 && dx >= 2 && dx <= 3) || (dx === 0 && dy >= 2 && dy <= 3))) continue;
      if (round === 1 && !(dx >= 1 && dy >= 1 && dx + dy >= 3 && dx + dy <= 4)) continue;
      if (round === 2 && !(dx + dy >= 2 && dx + dy <= 4)) continue;
      const wet = new Set();
      if (round === 2) {   // แอ่งน้ำวางบนทางตรงที่สั้นที่สุด ให้ต้องอ้อม
        const p0 = bfs(s, g, wet); if (!p0 || p0.length < 2) continue;
        const mid = p0[Math.floor((p0.length - 1) / 2)]; wet.add(key(mid.x, mid.y));
        if (rnd(2)) { const o = p0[p0.length - 2]; if (o && !(o.x === g[0] && o.y === g[1])) wet.add(key(o.x, o.y)); }
      }
      const path = bfs(s, g, wet); if (!path) continue;
      if (round === 2 && (path.length <= dx + dy || path.length > 6)) continue;
      return { s, g, wet, path };
    }
    return { s: [0, 1], g: [3, 1], wet: new Set(), path: [{ d: 'r', x: 1, y: 1 }, { d: 'r', x: 2, y: 1 }, { d: 'r', x: 3, y: 1 }] };
  }
  /* 10 ธ.ค. 69 รอบ 2 ครูสั่ง: จอเล็กไป › กระดาน 3D บนพื้นลาน เพื่อนตัวจริงเดินทีละช่อง ปุ่มใหญ่ด้านขวา */
  async function code(live) {
    for (let round = 0; round < 3 && live(); round++) {
      const L = codeLevel(round), food = FOOD[rnd(FOOD.length)];
      let prog = [], fails = 0, busy = false, done = null; const fin = new Promise(r => { done = r; });
      const intro = () => say(round === 2 ? ['y_code', 300, 'y_code_w'] : ['y_code']);
      Kid.codeBoard({ cw: CW, ch: CH, s: L.s, g: L.g, wet: L.wet, food: PIC('abc/' + food) });
      const p = panel('ky-code3', intro), box = p.querySelector('.ky-box');
      box.innerHTML = `<div class="ky-cround">${[0, 1, 2].map(k => `<i class="${k < round ? 'ok' : k === round ? 'on' : ''}"></i>`).join('')}</div>
        <div class="ky-prog" aria-label="ทางเดินที่เรียงไว้"></div>
        <div class="ky-pad">${['u', 'l', 'r', 'd'].map(d => `<button class="kb ky-dir d${d}" data-d="${d}" aria-label="${DTH[d]}">${ARW(d)}</button>`).join('')}</div>
        <div class="ky-act"><button class="kb ky-undo" aria-label="ลบลูกศรอันสุดท้าย"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 8 5 18l10 10M6 18h17a9 9 0 0 1 0 18h-6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <button class="kb big ky-run"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 7l22 13-22 13z" fill="currentColor"/></svg><span>เดิน</span></button></div>`;
      const pg = box.querySelector('.ky-prog'), MAX = 8;
      box.dataset.lv = JSON.stringify({ s: L.s, f: L.g, wet: [...L.wet].map(k => k.split(',').map(Number)), w: CW, h: CH, r: round });   // ให้ชุดทดสอบอ่านด่าน
      const draw = () => { pg.innerHTML = prog.map((d, i) => `<button class="ky-card" data-i="${i}" aria-label="${DTH[d]}">${ARW(d)}</button>`).join('') + (prog.length < MAX ? '<span class="ky-slot"></span>' : '');
        pg.querySelectorAll('.ky-card').forEach(c => c.onclick = () => { if (busy) return; prog.splice(+c.dataset.i, 1); Sfx.play('click'); draw(); }); };
      draw();
      box.querySelectorAll('.ky-dir').forEach(b => b.onclick = () => { if (busy) return; if (prog.length >= MAX) { shake(pg); return; } prog.push(b.dataset.d); Sfx.play('click'); draw(); say(['y_d_' + b.dataset.d]); });
      box.querySelector('.ky-undo').onclick = () => { if (busy || !prog.length) return; prog.pop(); Sfx.play('click'); draw(); };
      box.querySelector('.ky-run').onclick = async () => {
        if (busy) return; if (!prog.length) { shake(box.querySelector('.ky-pad')); say(['y_empty']); return; }
        busy = true; box.classList.add('running'); Voice.stop(); Kid.codeHint(null);
        let [x, y] = L.s, why = '', hitAt = -1;
        for (let i = 0; i < prog.length; i++) {
          if (!live()) return;
          pg.querySelectorAll('.ky-card').forEach((c, k) => c.classList.toggle('now', k === i));
          const d = prog[i], nx = x + DIRS[d][0], ny = y + DIRS[d][1];
          if (nx < 0 || ny < 0 || nx >= CW || ny >= CH) { why = 'y_bump'; hitAt = i; await Kid.codeBump(d); break; }
          Sfx.play('click'); await Kid.codeMove(d); x = nx; y = ny;
          if (L.wet.has(x + ',' + y)) { why = 'y_wet'; hitAt = i; await Kid.codeWet(); break; }
          if (x === L.g[0] && y === L.g[1] && i < prog.length - 1) { why = 'y_over'; hitAt = i; break; }
        }
        if (!live()) return;
        if (!why && !(x === L.g[0] && y === L.g[1])) why = 'y_short';
        if (!why) {   // ถึงอาหาร
          pg.querySelectorAll('.ky-card').forEach(c => c.classList.add('ok')); Sfx.play('right');
          await Kid.codeWin(); await say(['y_reach', 200, 'y_yum']); done(true); return;
        }
        Sfx.play('wrong'); if (hitAt >= 0) pg.querySelectorAll('.ky-card')[hitAt] && pg.querySelectorAll('.ky-card')[hitAt].classList.add('bad');
        await say([why]); if (!live()) return;
        await Kid.codeReset(); pg.querySelectorAll('.ky-card').forEach(c => c.classList.remove('now', 'bad'));
        box.classList.remove('running'); busy = false; fails++;
        if (fails >= 2) { Kid.codeHint(L.path); say(['y_hint']); }
      };
      intro(); await fin; p.remove();
    }
    Kid.codeEnd();
    return live();
  }
  /* ---------- 8) สมุดสะสม (10 ธ.ค. 69 รอบ 2 ครูสั่ง): หน้าสติกเกอร์ลากแปะบนฉาก · เพื่อนสัตว์ (ตัวที่ยังไม่มีเป็นเงา) · ชุดที่สะสม
     สติกเกอร์: เริ่มมี 8 ใบ · ได้เพิ่มจากเรียนจบบท (บทละ 1 ใบ) · แลกซองละ 3 ใบด้วยดาว PACK_P ดวง · ตำแหน่งที่แปะบันทึกไว้ทุกฉาก ---------- */
  const PACK_P = 5, BK = () => KH_DATA.book, ST = (k) => 'assets/book/st/' + k + '.webp';
  Y.stickers = (save) => { if (!Array.isArray(save.stk)) { save.stk = BK().st.slice(0, 0).concat(['apple', 'banana', 'cake', 'duck', 'rabbit', 'ball', 'kite', 'star']); save.stkNew = []; } return save.stk; };
  /* ได้สติกเกอร์ใหม่ n ใบ (สุ่มจากที่ยังไม่มี) คืนรายชื่อที่ได้ */
  Y.giveSticker = (save, n) => { const have = Y.stickers(save), left = shuf(BK().st.filter(k => have.indexOf(k) < 0)).slice(0, n || 1);
    left.forEach(k => { have.push(k); (save.stkNew = save.stkNew || []).push(k); }); return left; };
  /* ลากด้วยนิ้ว: เริ่มลากเมื่อขยับเกิน 8 px (ถ้าแนวนอนใน tray = เลื่อนแถบแทน) */
  function dragger(src, o) {
    src.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return; const x0 = e.clientX, y0 = e.clientY; let g = null, moved = false;
      const mv = (ev) => { const dx = ev.clientX - x0, dy = ev.clientY - y0;
        if (!g) { if (Math.hypot(dx, dy) < 8) return; if (o.tray && Math.abs(dx) > Math.abs(dy) * 1.2) { end(); return; } moved = true; g = o.start(ev); if (!g) { end(); return; } }
        ev.preventDefault(); g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px'; o.move && o.move(ev); };
      const up = (ev) => { end(); if (g) o.drop(ev, g); else if (!moved && o.tap) o.tap(ev); };
      const end = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
      addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  }
  const ghost = (src, size) => { const g = document.createElement('img'); g.src = src; g.className = 'sk-ghost'; g.alt = ''; g.style.width = g.style.height = size + 'px'; document.body.appendChild(g); return g; };
  async function book(live) {
    let done = null; const fin = new Promise(r => { done = r; });
    const S = C.save; Y.stickers(S); S.book = S.book || {}; let page = 'st', scene = S.bookScene || BK().bg[0];
    const own = Friends.ALL.filter(f => (S.friends || []).indexOf(f.id) >= 0).length;
    const p = mount(`<button class="kb ic kh-back" aria-label="กลับลานเล่น">${IC().back}</button>
      <div class="sk-book"><div class="sk-tabs" role="tablist">
        <button class="kb sk-tab" data-p="st"><img src="${ST('star')}" alt=""><b>สติกเกอร์</b><em>${S.stk.length} จาก ${BK().st.length}</em></button>
        <button class="kb sk-tab" data-p="pals"><img src="assets/portraits/mon_${(Friends.ALL[0] || {}).id}.webp" alt=""><b>เพื่อนสัตว์</b><em>${own} จาก ${Friends.ALL.length}</em></button>
        <button class="kb sk-tab" data-p="dress"><span class="hg">${IC().hanger}</span><b>ชุดของเรา</b></button>
        <div class="ky-coins">${IC().star}<b>${C.coins()}</b></div></div>
        <div class="sk-page"></div></div>`, 'kh-hud ky-play sk-bookp');
    const pg = p.querySelector('.sk-page'), coin = () => { p.querySelector('.ky-coins b').textContent = C.coins(); };
    p.querySelector('.kh-back').onclick = () => { Sfx.play('click'); alive++; Voice.stop(); p.remove(); hub(); done(false); };
    const tabs = () => p.querySelectorAll('.sk-tab').forEach(b => b.classList.toggle('on', b.dataset.p === page));
    p.querySelectorAll('.sk-tab').forEach(b => b.onclick = () => { if (b.dataset.p === page) return; Sfx.play('click'); page = b.dataset.p; draw(); });
    function draw() { tabs(); pg.className = 'sk-page sk-p-' + page; ({ st: drawSt, pals: drawPals, dress: drawDress })[page](); }
    /* หน้าสติกเกอร์ */
    function drawSt() {
      const L = (S.book[scene] = S.book[scene] || []);
      pg.innerHTML = `<div class="sk-scenes">${BK().bg.map(k => `<button class="kb sk-sc${k === scene ? ' on' : ''}" data-k="${k}"><img src="assets/book/bg_${k}.webp" alt=""></button>`).join('')}</div>
        <div class="sk-board" style="background-image:url(assets/book/bg_${scene}.webp)"></div>
        <div class="sk-trayw"><div class="sk-tray">${S.stk.map(k => `<button class="sk-it${(S.stkNew || []).indexOf(k) >= 0 ? ' new' : ''}" data-k="${k}" aria-label="สติกเกอร์"><img src="${ST(k)}" alt="" draggable="false"></button>`).join('')}</div>
          <button class="kb sk-pack"><img src="${ST('star')}" alt=""><b>ซองใหม่</b><em>${IC().star}${PACK_P}</em></button></div>`;
      const board = pg.querySelector('.sk-board');
      pg.querySelectorAll('.sk-sc').forEach(b => b.onclick = () => { Sfx.play('click'); scene = S.bookScene = b.dataset.k; C.store(); drawSt(); });
      const SZ = [11, 15, 20];   // ขนาด % ความกว้างฉาก (แตะสติกเกอร์บนฉาก = เปลี่ยนขนาด)
      const put = () => { board.innerHTML = L.map((s, i) => `<img class="sk-pl" data-i="${i}" src="${ST(s.k)}" alt="" draggable="false" style="left:${s.x}%;top:${s.y}%;width:${SZ[s.s || 0]}%">`).join('');
        board.querySelectorAll('.sk-pl').forEach(im => { const s = L[+im.dataset.i];
          dragger(im, { start: () => { im.style.visibility = 'hidden'; return ghost(im.src, im.getBoundingClientRect().width); },
            tap: () => { s.s = ((s.s || 0) + 1) % SZ.length; Sfx.play('click'); C.store(); put(); },
            drop: (ev, g) => { g.remove(); const r = board.getBoundingClientRect();
              if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) { L.splice(L.indexOf(s), 1); Sfx.play('dodge'); }   // ลากออกนอกฉาก = เอาออก
              else { s.x = +((ev.clientX - r.left) / r.width * 100).toFixed(1); s.y = +((ev.clientY - r.top) / r.height * 100).toFixed(1); Sfx.play('click'); }
              C.store(); put(); } }); }); };
      put();
      pg.querySelectorAll('.sk-it').forEach(b => dragger(b, { tray: true,
        start: () => { board.classList.add('drop'); return ghost(ST(b.dataset.k), Math.max(64, board.getBoundingClientRect().width * 0.15)); },
        tap: () => { Sfx.play('click'); b.classList.remove('jig'); void b.offsetWidth; b.classList.add('jig'); say(['y_book']); },
        drop: (ev, g) => { g.remove(); board.classList.remove('drop'); const r = board.getBoundingClientRect();
          if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) return;
          if (L.length >= 30) L.shift();
          L.push({ k: b.dataset.k, x: +((ev.clientX - r.left) / r.width * 100).toFixed(1), y: +((ev.clientY - r.top) / r.height * 100).toFixed(1), s: 1 });
          S.stkNew = (S.stkNew || []).filter(x => x !== b.dataset.k); b.classList.remove('new'); Sfx.play('right'); C.store(); put(); } }));
      pg.querySelector('.sk-pack').onclick = async () => {
        if (S.stk.length >= BK().st.length) { say(['y_book_all']); return; }
        if (C.coins() < PACK_P) { Sfx.play('wrong'); KApp.broke(PACK_P); return; }
        C.spend(PACK_P); coin(); const got = Y.giveSticker(S, 3); C.store(); Sfx.play('win');
        const ov = mount(`<div class="sk-open">${got.map((k, i) => `<div class="sk-card" style="--d:${i * 0.18}s"><img src="${ST(k)}" alt=""></div>`).join('')}<button class="kb big sk-ok"><span>เอาไปแปะ</span></button></div>`, 'sk-packov');
        say(['y_book_pack']); ov.querySelector('.sk-ok').onclick = () => { Sfx.play('click'); ov.remove(); drawSt(); p.querySelector('.sk-tab[data-p=st] em').textContent = S.stk.length + ' จาก ' + BK().st.length; };
      };
    }
    /* หน้าเพื่อนสัตว์: มีแล้วเป็นภาพสี ยังไม่มีเป็นเงา */
    function drawPals() {
      pg.innerHTML = `<div class="sk-grid">${Friends.ALL.map(f => { const has = (S.friends || []).indexOf(f.id) >= 0;
        return `<button class="kb sk-pal${has ? '' : ' no'}" data-m="${f.id}"><img src="assets/portraits/mon_${f.id}.webp" alt=""><b>${has ? Vfx.esc(f.th) : '?'}</b></button>`; }).join('')}</div>`;
      pg.querySelectorAll('.sk-pal').forEach(b => b.onclick = () => { Sfx.play(b.classList.contains('no') ? 'wrong' : 'right'); b.classList.remove('jig'); void b.offsetWidth; b.classList.add('jig'); if (b.classList.contains('no')) say(['y_book_pals']); });
      say(['y_book_pals']);
    }
    /* หน้าชุด: แต่ละหมวดมีกี่ชิ้นจากทั้งหมด + ภาพชิ้นที่มี */
    function drawDress() {
      const L = C.outfits ? C.outfits() : [];
      pg.innerHTML = `<div class="sk-dress">${L.map(s => `<div class="sk-row"><div class="sk-rh"><b>${s.th}</b><em>${s.own.length} จาก ${s.total}</em><i style="--p:${Math.round(s.own.length / Math.max(1, s.total) * 100)}%"></i></div>
        <div class="sk-own">${s.own.length ? s.own.map(t => `<img src="${t}" alt="" loading="lazy">`).join('') : '<span class="sk-empty">ยังไม่มี</span>'}</div></div>`).join('')}</div>`;
      say(['y_book_dress']);
    }
    draw(); say(['y_book']);
    await fin; return false;
  }
  /* ---------- 9) จิ๊กซอว์: ภาพฉากจากบทเรียน ตัด 2×2 (รอบแรก) › 3×2 ลากชิ้นไปวางช่องที่ถูก ---------- */
  async function jig(live) {
    const pics = BK().jig; if (!pics.length) return false;
    for (let round = 0; round < 2 && live(); round++) {
      const pic = pics[rnd(pics.length)], cols = round ? 3 : 2, rows = 2, N = cols * rows; let placed = 0, done = null; const fin = new Promise(r => { done = r; });
      const p = panel('ky-jig', () => say(['y_jig'])), box = p.querySelector('.ky-box');
      const tile = (i) => `background-image:url(assets/pic/${pic}.webp);background-size:${cols * 100}% ${rows * 100}%;background-position:${(i % cols) / (cols - 1) * 100}% ${Math.floor(i / cols) / (rows - 1) * 100}%`;
      box.innerHTML = `<div class="kj-board" style="--c:${cols};--r:${rows}">${Array.from({ length: N }, (_, i) => `<div class="kj-slot" data-i="${i}"></div>`).join('')}</div>
        <div class="kj-tray">${shuf(Array.from({ length: N }, (_, i) => i)).map(i => `<div class="kj-pc" data-i="${i}" style="${tile(i)}"></div>`).join('')}</div>`;
      const board = box.querySelector('.kj-board');
      box.querySelectorAll('.kj-pc').forEach(pc => dragger(pc, {
        start: () => { const r = board.querySelector('.kj-slot').getBoundingClientRect(), g = document.createElement('div'); g.className = 'sk-ghost kj-g'; g.style.cssText = tile(+pc.dataset.i) + `;width:${r.width}px;height:${r.height}px`; document.body.appendChild(g); pc.classList.add('lift'); return g; },
        tap: () => { Sfx.play('click'); say(['y_jig']); },
        drop: (ev, g) => { g.remove(); pc.classList.remove('lift');
          const t = document.elementFromPoint(ev.clientX, ev.clientY), sl = t && t.closest && t.closest('.kj-slot');
          if (sl && sl.dataset.i === pc.dataset.i && !sl.classList.contains('ok')) { sl.classList.add('ok'); sl.style.cssText = tile(+pc.dataset.i); pc.remove(); placed++; Sfx.play('right');
            if (placed === N) { Kid.yardDo('happy'); board.classList.add('done'); say(['y_jig_ok']).then(() => wait(600)).then(() => done(true)); } }
          else { Sfx.play('wrong'); shake(pc); if (sl) Kid.yardDo('no'); } } }));
      say(['y_jig']); await fin; p.remove();
    }
    return live();
  }
  /* ---------- 7) ไข่สุ่ม: ใช้ดาวแลกไข่ แตะ 3 ครั้งให้แตก ได้เพื่อนใหม่แบบสุ่ม (ได้ตัวที่ยังไม่มีก่อน) ---------- */
  const EGG_P = 15;   // 10 ธ.ค. 69 รอบ 2 ปรับสมดุล: เรียน 2 บทแลกไข่ได้ 1 ใบ
  async function egg(live) {
    let done = null; const fin = new Promise(z => { done = z; });
    const p = panel('ky-egg', () => say(['y_egg'])), box = p.querySelector('.ky-box');
    box.innerHTML = `<div class="ky-eggs">${['egg_pink', 'egg_blue', 'egg_gold'].map(e => `<button class="kb ky-eg" data-e="${e}"><img src="${PIC(e)}" alt=""><em>${IC().star}${EGG_P}</em></button>`).join('')}</div>`;
    box.querySelectorAll('.ky-eg').forEach(b => b.onclick = async () => {
      if (C.coins() < EGG_P) { Sfx.play('wrong'); shake(b); KApp.broke(EGG_P); return; }   // ดาวไม่พอ › ไกด์พาไปเรียน
      C.spend(EGG_P); Sfx.play('click');
      box.innerHTML = `<button class="kb ky-big"><img src="${PIC(b.dataset.e)}" alt=""></button><p class="ky-tip">แตะไข่ 3 ครั้ง</p>`;
      const big = box.querySelector('.ky-big'); let taps = 0; say(['y_egg']);
      big.onclick = async () => {
        taps++; big.classList.remove('wob'); void big.offsetWidth; big.classList.add('wob'); Sfx.play('click');
        if (taps < 3) { if (taps === 2) big.querySelector('img').src = PIC('egg_crack'); say(['y_tap']); return; }
        big.onclick = null; big.classList.add('pop'); Sfx.play('win');
        const not = Friends.ALL.filter(f => C.save.friends.indexOf(f.id) < 0), got = not.length ? not[rnd(not.length)] : Friends.ALL[rnd(Friends.ALL.length)], isNew = !!not.length;
        if (isNew) C.save.friends.push(got.id); else { C.save.spent -= Math.floor(EGG_P / 2); C.store(); }   // ได้ตัวซ้ำ คืนดาวครึ่งหนึ่ง (ไม่นับเพดานดาวจากการเล่น)
        C.save.yardMon = got.id; C.store(); await wait(450);
        box.innerHTML = `<div class="ky-got"><img src="assets/portraits/mon_${got.id}.webp" alt=""><b>${Vfx.esc(got.th)}</b><span>${isNew ? 'เพื่อนใหม่' : 'เพื่อนเดิม ได้ดาวคืน ' + Math.floor(EGG_P / 2)}</span></div>`;
        await Kid.yardMon(got.id); Kid.yardDo('happy'); await say([isNew ? 'y_new' : 'y_dup', 200, 'y_m_' + got.id]); await wait(900); done(true);
      };
    });
    say(['y_egg']); await fin; p.remove(); return live();
  }
  /* ปิดลานเล่นทันที (ไกด์พาไปเรียน) */
  Y.close = () => { alive++; Voice.stop(); Kid.codeEnd && Kid.codeEnd(); if (el) { el.remove(); el = null; } document.querySelectorAll('.ky-play').forEach(x => x.remove()); Kid.yardOff(); };
  Y.debug = () => ({ alive, mon: C && C.mon(), coins: C && C.coins() });
  return Y;
})();

/* ---- 87-strokes.js ---- */
/* สร้างจาก strokes/make.py ห้ามแก้ไฟล์นี้โดยตรง · ลำดับและทิศการเขียนของอังกฤษกับเลขอารบิก: a = ความกว้าง, s = เส้น (x,y สลับกัน แกน y ขึ้น ตัวใหญ่สูง 100) */
const KH_STROKES = {
"0":{a:70.0,s:[[35.0,100.0,32.5,99.8,30.1,99.2,27.8,98.2,25.6,97.0,23.5,95.6,21.7,93.9,20.0,92.1,18.4,90.2,17.0,88.2,15.6,86.0,14.4,83.9,13.4,81.6,12.3,79.3,11.5,77.0,10.6,74.6,10.0,72.2,9.3,69.8,8.8,67.4,8.3,64.9,7.9,62.4,7.6,60.0,7.4,57.5,7.1,55.0,7.1,52.5,7.0,50.0,7.1,47.5,7.1,45.0,7.4,42.5,7.6,40.0,7.9,37.6,8.3,35.1,8.8,32.6,9.3,30.2,10.0,27.8,10.6,25.4,11.5,23.0,12.3,20.7,13.4,18.4,14.4,16.1,15.6,14.0,17.0,11.8,18.4,9.8,20.0,7.9,21.7,6.1,23.5,4.4,25.6,3.0,27.8,1.8,30.1,0.8,32.5,0.2,35.0,0.0,37.5,0.2,39.9,0.8,42.2,1.8,44.4,3.0,46.5,4.4,48.3,6.1,50.0,7.9,51.6,9.8,53.0,11.8,54.4,14.0,55.6,16.1,56.6,18.4,57.7,20.7,58.5,23.0,59.4,25.4,60.0,27.8,60.7,30.2,61.2,32.6,61.7,35.1,62.1,37.6,62.4,40.0,62.6,42.5,62.9,45.0,62.9,47.5,63.0,50.0,62.9,52.5,62.9,55.0,62.6,57.5,62.4,60.0,62.1,62.4,61.7,64.9,61.2,67.4,60.7,69.8,60.0,72.2,59.4,74.6,58.5,77.0,57.7,79.3,56.6,81.6,55.6,83.9,54.4,86.0,53.0,88.2,51.6,90.2,50.0,92.1,48.3,93.9,46.5,95.6,44.4,97.0,42.2,98.2,39.9,99.2,37.5,99.8,35.0,100.0]]},
"1":{a:32.0,s:[[7.0,82.0,8.8,83.8,10.5,85.5,12.3,87.3,14.1,89.1,15.9,90.9,17.6,92.6,19.4,94.4,21.2,96.2,23.0,98.0,24.7,99.7,25.0,97.9,25.0,95.3,25.0,92.8,25.0,90.3,25.0,87.8,25.0,85.3,25.0,82.8,25.0,80.3,25.0,77.8,25.0,75.3,25.0,72.8,25.0,70.3,25.0,67.7,25.0,65.2,25.0,62.7,25.0,60.2,25.0,57.7,25.0,55.2,25.0,52.7,25.0,50.2,25.0,47.7,25.0,45.2,25.0,42.7,25.0,40.1,25.0,37.6,25.0,35.1,25.0,32.6,25.0,30.1,25.0,27.6,25.0,25.1,25.0,22.6,25.0,20.1,25.0,17.6,25.0,15.1,25.0,12.5,25.0,10.0,25.0,7.5,25.0,5.0,25.0,2.5,25.0,0.0]]},
"2":{a:69.6,s:[[7.0,80.2,7.6,82.6,8.5,85.0,9.6,87.2,11.0,89.3,12.5,91.3,14.3,93.0,16.2,94.6,18.3,96.0,20.5,97.2,22.8,98.2,25.2,99.0,27.7,99.5,30.2,99.9,32.7,100.0,35.2,99.9,37.6,99.5,40.1,99.0,42.5,98.2,44.8,97.2,47.0,96.0,49.0,94.6,51.0,93.0,52.7,91.2,54.3,89.2,55.6,87.1,56.7,84.8,57.6,82.5,58.2,80.1,58.5,77.6,58.6,75.1,58.3,72.6,57.8,70.1,57.0,67.8,55.9,65.5,54.6,63.3,53.2,61.3,51.7,59.3,50.1,57.3,48.6,55.3,47.1,53.3,45.6,51.3,44.1,49.3,42.6,47.3,41.0,45.3,39.5,43.3,38.0,41.3,36.5,39.3,35.0,37.3,33.4,35.3,31.9,33.3,30.4,31.3,28.9,29.3,27.4,27.3,25.9,25.3,24.3,23.3,22.8,21.3,21.3,19.3,19.8,17.3,18.3,15.3,16.7,13.3,15.2,11.3,13.7,9.4,12.2,7.4,10.7,5.4,9.2,3.4,7.6,1.4,7.4,0.0,9.9,0.0,12.4,0.0,14.9,0.0,17.4,0.0,20.0,0.0,22.5,0.0,25.0,0.0,27.5,0.0,30.0,0.0,32.5,0.0,35.0,0.0,37.5,0.0,40.0,0.0,42.5,0.0,45.0,0.0,47.6,0.0,50.1,0.0,52.6,0.0,55.1,0.0,57.6,0.0,60.1,0.0,62.6,0.0]]},
"3":{a:66.2,s:[[10.5,88.0,11.8,90.1,13.4,92.0,15.1,93.8,17.1,95.4,19.1,96.7,21.4,97.9,23.7,98.8,26.1,99.4,28.5,99.8,31.0,100.0,33.5,99.9,36.0,99.5,38.4,98.9,40.7,98.0,42.9,96.9,45.0,95.6,47.0,94.1,48.8,92.4,50.4,90.5,51.8,88.4,52.9,86.2,53.9,83.9,54.6,81.5,55.0,79.1,55.2,76.6,55.1,74.1,54.8,71.6,54.2,69.2,53.4,66.9,52.4,64.6,51.1,62.5,49.6,60.5,47.9,58.7,46.0,57.1,43.9,55.7,41.8,54.5,39.5,53.5,37.1,52.8,34.7,52.3,32.2,52.0,32.8,51.9,35.3,51.7,37.7,51.3,40.1,50.6,42.5,49.8,44.7,48.8,46.9,47.5,48.9,46.1,50.8,44.5,52.6,42.8,54.2,40.9,55.6,38.8,56.8,36.6,57.8,34.3,58.5,32.0,59.0,29.5,59.2,27.0,59.2,24.6,58.9,22.1,58.4,19.7,57.6,17.3,56.6,15.0,55.4,12.9,54.0,10.8,52.3,8.9,50.6,7.2,48.6,5.6,46.5,4.3,44.4,3.1,42.1,2.1,39.8,1.2,37.3,0.6,34.9,0.2,32.4,0.1,29.9,0.1,27.4,0.3,25.0,0.7,22.6,1.3,20.2,2.1,18.0,3.1,15.8,4.4,13.7,5.8,11.8,7.3,10.0,9.1,8.4,11.0,7.0,13.0]]},
"4":{a:75.7,s:[[46.7,100.0,45.5,97.8,44.2,95.7,43.0,93.5,41.8,91.3,40.5,89.1,39.3,87.0,38.0,84.8,36.8,82.6,35.6,80.4,34.3,78.3,33.1,76.1,31.8,73.9,30.6,71.8,29.3,69.6,28.1,67.4,26.9,65.2,25.6,63.1,24.4,60.9,23.1,58.7,21.9,56.6,20.7,54.4,19.4,52.2,18.2,50.0,16.9,47.9,15.7,45.7,14.4,43.5,13.2,41.3,12.0,39.2,10.7,37.0,9.5,34.8,8.2,32.7,7.0,30.5,8.7,30.0,11.2,30.0,13.7,30.0,16.2,30.0,18.7,30.0,21.2,30.0,23.7,30.0,26.2,30.0,28.7,30.0,31.2,30.0,33.7,30.0,36.2,30.0,38.7,30.0,41.2,30.0,43.7,30.0,46.2,30.0,48.7,30.0,51.2,30.0,53.7,30.0,56.2,30.0,58.7,30.0,61.2,30.0,63.7,30.0,66.2,30.0,68.7,30.0],[50.7,66.0,50.7,63.5,50.7,60.9,50.7,58.4,50.7,55.8,50.7,53.3,50.7,50.8,50.7,48.2,50.7,45.7,50.7,43.2,50.7,40.6,50.7,38.1,50.7,35.5,50.7,33.0,50.7,30.5,50.7,27.9,50.7,25.4,50.7,22.8,50.7,20.3,50.7,17.8,50.7,15.2,50.7,12.7,50.7,10.2,50.7,7.6,50.7,5.1,50.7,2.5,50.7,0.0]]},
"5":{a:66.2,s:[[13.2,100.0,13.1,97.5,12.9,95.0,12.7,92.5,12.6,90.0,12.4,87.6,12.2,85.1,12.1,82.6,11.9,80.1,11.7,77.6,11.6,75.1,11.4,72.6,11.2,70.1,11.0,67.7,10.9,65.2,10.7,62.7,10.5,60.2,10.4,57.7,11.0,56.1,13.4,56.7,15.3,58.3,17.3,59.7,19.5,61.0,21.7,62.1,24.1,62.9,26.5,63.5,29.0,63.9,31.5,64.0,33.9,63.8,36.4,63.4,38.8,62.8,41.2,61.9,43.4,60.8,45.5,59.5,47.5,58.0,49.4,56.4,51.1,54.6,52.6,52.6,54.0,50.5,55.3,48.4,56.4,46.1,57.2,43.8,58.0,41.4,58.5,39.0,59.0,36.5,59.2,34.1,59.2,31.6,59.1,29.1,58.8,26.6,58.4,24.2,57.7,21.7,57.0,19.4,56.0,17.1,54.9,14.9,53.6,12.7,52.1,10.7,50.5,8.8,48.7,7.0,46.8,5.5,44.8,4.0,42.6,2.8,40.4,1.7,38.0,1.0,35.6,0.4,33.1,0.1,30.6,0.1,28.1,0.2,25.7,0.7,23.3,1.4,21.0,2.3,18.7,3.4,16.6,4.8,14.6,6.3,12.8,7.9,11.1,9.8,9.6,11.8,8.2,13.8,7.0,16.0],[13.2,100.0,15.8,100.0,18.4,100.0,20.9,100.0,23.5,100.0,26.0,100.0,28.6,100.0,31.1,100.0,33.7,100.0,36.2,100.0,38.8,100.0,41.4,100.0,43.9,100.0,46.5,100.0,49.0,100.0,51.6,100.0,54.1,100.0,56.7,100.0,59.2,100.0]]},
"6":{a:66.0,s:[[53.0,98.0,50.8,96.9,48.5,95.8,46.3,94.6,44.0,93.5,41.8,92.4,39.5,91.3,37.3,90.1,35.0,89.0,32.8,87.8,31.3,85.8,29.7,83.9,28.1,81.9,26.6,80.0,25.0,78.0,23.4,76.0,21.9,74.1,20.3,72.1,18.7,70.2,17.2,68.2,16.2,65.9,15.3,63.5,14.4,61.2,13.6,58.8,12.7,56.5,11.8,54.1,10.9,51.8,10.0,49.4,9.2,47.1,8.3,44.7,7.9,42.3,7.7,39.8,7.5,37.3,7.3,34.7,7.2,32.2,7.0,29.7,7.1,27.2,7.4,24.7,7.9,22.3,8.6,19.9,9.4,17.5,10.4,15.2,11.6,13.0,13.0,10.9,14.6,8.9,16.3,7.1,18.1,5.4,20.2,3.9,22.3,2.7,24.6,1.6,27.0,0.8,29.4,0.3,31.9,0.1,34.5,0.1,36.9,0.4,39.4,1.0,41.7,1.8,44.0,2.9,46.2,4.1,48.2,5.7,50.0,7.4,51.7,9.2,53.2,11.2,54.6,13.3,55.8,15.5,56.8,17.8,57.6,20.2,58.2,22.7,58.6,25.1,58.9,27.6,59.0,30.1,58.9,32.6,58.6,35.1,58.1,37.6,57.5,40.0,56.7,42.4,55.7,44.7,54.4,46.9,53.1,49.0,51.5,51.0,49.8,52.8,48.0,54.5,46.0,56.0,43.8,57.3,41.5,58.3,39.1,59.1,36.7,59.7,34.2,59.9,31.7,59.9,29.2,59.6,26.7,59.1,24.4,58.3,22.1,57.2,19.9,55.9,17.9,54.4,16.1,52.7,14.4,50.9,12.8,48.9,11.5,46.8,10.3,44.6,9.3,42.3,8.5,39.9,7.9,37.5,7.4,35.0,7.1,32.5,7.0,30.0]]},
"7":{a:69.4,s:[[7.0,100.0,9.5,100.0,12.0,100.0,14.5,100.0,17.0,100.0,19.5,100.0,22.0,100.0,24.6,100.0,27.1,100.0,29.6,100.0,32.1,100.0,34.6,100.0,37.1,100.0,39.6,100.0,42.1,100.0,44.6,100.0,47.1,100.0,49.6,100.0,52.1,100.0,54.6,100.0,57.1,100.0,59.7,100.0,62.2,100.0,62.4,98.4,61.5,96.1,60.6,93.8,59.7,91.4,58.8,89.1,58.0,86.7,57.1,84.4,56.2,82.0,55.3,79.7,54.4,77.3,53.5,75.0,52.6,72.7,51.7,70.3,50.8,68.0,49.9,65.6,49.0,63.3,48.2,60.9,47.3,58.6,46.4,56.3,45.5,53.9,44.6,51.6,43.7,49.2,42.8,46.9,41.9,44.5,41.0,42.2,40.1,39.8,39.3,37.5,38.4,35.2,37.5,32.8,36.6,30.5,35.7,28.1,34.8,25.8,33.9,23.4,33.0,21.1,32.1,18.8,31.2,16.4,30.3,14.1,29.5,11.7,28.6,9.4,27.7,7.0,26.8,4.7,25.9,2.3,25.0,0.0]]},
"8":{a:66.0,s:[[33.0,100.0,30.5,99.8,28.0,99.4,25.6,98.6,23.4,97.6,21.2,96.3,19.3,94.7,17.5,93.0,15.9,91.1,14.5,89.0,13.3,86.8,12.4,84.4,11.7,82.0,11.3,79.6,11.0,77.1,11.0,74.6,11.3,72.1,11.8,69.7,12.5,67.3,13.5,65.0,14.7,62.8,16.1,60.7,17.7,58.8,19.5,57.1,21.5,55.6,23.6,54.3,25.9,53.3,28.3,52.5,30.8,52.1,33.3,52.0,35.8,51.8,38.3,51.5,40.7,50.8,43.0,50.0,45.3,48.9,47.4,47.6,49.4,46.1,51.3,44.4,53.0,42.6,54.5,40.6,55.8,38.4,56.9,36.2,57.8,33.9,58.4,31.4,58.8,29.0,59.0,26.5,58.9,24.0,58.5,21.5,58.0,19.1,57.2,16.7,56.2,14.4,55.0,12.2,53.6,10.2,51.9,8.2,50.2,6.5,48.2,4.9,46.1,3.6,43.9,2.4,41.6,1.5,39.2,0.8,36.7,0.3,34.2,0.1,31.7,0.1,29.2,0.3,26.8,0.8,24.4,1.5,22.1,2.4,19.8,3.6,17.7,4.9,15.8,6.5,14.0,8.2,12.4,10.2,11.0,12.2,9.7,14.4,8.7,16.7,8.0,19.1,7.4,21.5,7.1,24.0,7.0,26.5,7.2,29.0,7.6,31.4,8.2,33.9,9.1,36.2,10.2,38.4,11.5,40.6,13.0,42.6,14.7,44.4,16.5,46.1,18.5,47.6,20.7,48.9,22.9,50.0,25.3,50.8,27.7,51.5,30.2,51.8,32.7,52.0,35.2,52.1,37.6,52.5,40.0,53.3,42.3,54.3,44.5,55.6,46.5,57.1,48.3,58.8,49.9,60.7,51.3,62.8,52.5,65.0,53.4,67.3,54.2,69.7,54.7,72.1,54.9,74.6,54.9,77.1,54.7,79.6,54.2,82.0,53.5,84.4,52.6,86.8,51.4,89.0,50.1,91.1,48.5,93.0,46.7,94.7,44.7,96.3,42.6,97.6,40.3,98.6,37.9,99.4,35.5,99.8,33.0,100.0]]},
"9":{a:66.0,s:[[59.0,72.0,58.9,74.5,58.6,77.0,58.0,79.4,57.3,81.8,56.4,84.1,55.3,86.3,54.0,88.5,52.5,90.4,50.9,92.3,49.0,94.0,47.1,95.5,45.0,96.8,42.7,97.9,40.4,98.8,38.0,99.5,35.5,99.9,33.1,100.0,30.6,99.9,28.1,99.5,25.7,98.8,23.4,98.0,21.1,96.9,19.0,95.6,17.0,94.1,15.2,92.4,13.5,90.5,12.0,88.6,10.7,86.4,9.6,84.2,8.7,81.9,8.0,79.5,7.5,77.1,7.1,74.6,7.0,72.1,7.1,69.6,7.4,67.2,7.9,64.7,8.6,62.3,9.5,60.0,10.6,57.8,11.9,55.6,13.4,53.6,15.0,51.8,16.9,50.1,18.8,48.6,20.9,47.2,23.1,46.1,25.5,45.2,27.9,44.6,30.3,44.2,32.8,44.0,35.3,44.1,37.8,44.5,40.2,45.1,42.5,46.0,44.7,47.1,46.9,48.4,48.9,49.9,50.7,51.5,52.4,53.4,53.9,55.4,55.2,57.5,56.3,59.7,57.2,62.0,58.0,64.4,58.5,66.8,58.9,69.3,59.0,71.8,59.0,69.7,59.0,67.3,59.0,64.8,59.0,62.3,59.0,59.8,59.0,57.3,59.0,54.8,59.0,52.3,59.0,49.8,59.0,47.3,59.0,44.8,59.0,42.3,59.0,39.9,59.0,37.4,59.0,34.9,59.0,32.4,59.0,29.9,59.0,27.4,59.0,24.9,59.0,22.4,59.0,19.9,59.0,17.4,59.0,14.9,59.0,12.5,59.0,10.0,59.0,7.5,59.0,5.0,59.0,2.5,59.0,0.0]]},
"a":{a:66.0,s:[[57.4,40.3,56.5,42.6,55.5,44.9,54.3,47.1,52.9,49.2,51.4,51.2,49.6,53.0,47.7,54.7,45.7,56.1,43.5,57.4,41.2,58.4,38.8,59.2,36.4,59.7,33.9,59.9,31.4,59.9,28.9,59.6,26.4,59.0,24.1,58.2,21.8,57.1,19.7,55.7,17.7,54.2,15.8,52.5,14.1,50.6,12.6,48.6,11.3,46.5,10.1,44.3,9.2,42.0,8.4,39.6,7.8,37.1,7.3,34.7,7.0,32.2,7.0,29.6,7.1,27.1,7.4,24.6,7.9,22.2,8.5,19.7,9.4,17.4,10.4,15.1,11.7,12.9,13.0,10.8,14.6,8.8,16.3,7.0,18.2,5.3,20.3,3.9,22.4,2.6,24.7,1.6,27.1,0.8,29.6,0.3,32.1,0.1,34.6,0.1,37.1,0.4,39.5,1.0,41.9,1.8,44.2,2.9,46.3,4.3,48.3,5.8,50.1,7.5,51.8,9.4,53.3,11.4,54.7,13.5,55.8,15.7,56.8,18.0,57.6,20.4,58.2,22.9,58.6,25.3,58.9,27.8,58.9,30.4,58.8,32.9,58.5,35.4,58.0,37.8,57.4,40.3],[59.0,60.0,59.0,57.5,59.0,55.0,59.0,52.5,59.0,50.0,59.0,47.5,59.0,45.0,59.0,42.5,59.0,40.0,59.0,37.5,59.0,35.0,59.0,32.5,59.0,30.0,59.0,27.5,59.0,25.0,59.0,22.5,59.0,20.0,59.0,17.5,59.0,15.0,59.0,12.5,59.0,10.0,59.0,7.5,59.0,5.0,59.0,2.5,59.0,0.0]]},
"b":{a:63.9,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,30.0,7.1,32.5,7.4,35.0,7.8,37.5,8.4,39.9,9.2,42.3,10.2,44.6,11.3,46.8,12.7,48.9,14.2,51.0,15.8,52.8,17.6,54.5,19.6,56.1,21.8,57.4,24.0,58.4,26.4,59.2,28.9,59.7,31.4,60.0,33.9,59.9,36.4,59.5,38.8,58.8,41.1,57.9,43.3,56.7,45.4,55.3,47.3,53.7,49.0,51.9,50.6,50.0,52.0,47.9,53.3,45.7,54.3,43.4,55.2,41.1,55.9,38.7,56.5,36.2,56.8,33.8,56.9,31.3,56.9,28.7,56.8,26.2,56.5,23.8,55.9,21.3,55.2,18.9,54.3,16.6,53.3,14.3,52.0,12.1,50.6,10.0,49.0,8.1,47.3,6.3,45.4,4.7,43.3,3.3,41.1,2.1,38.8,1.2,36.4,0.5,33.9,0.1,31.4,0.0,28.9,0.3,26.4,0.8,24.0,1.6,21.8,2.6,19.6,3.9,17.6,5.5,15.8,7.2,14.2,9.0,12.7,11.1,11.3,13.2,10.2,15.4,9.2,17.7,8.4,20.1,7.8,22.5,7.4,25.0,7.1,27.5,7.0,30.0]]},
"c":{a:60.7,s:[[53.7,52.3,51.8,53.9,49.8,55.4,47.6,56.7,45.4,57.8,43.0,58.7,40.6,59.4,38.2,59.8,35.7,60.0,33.2,59.9,30.7,59.6,28.3,59.1,25.9,58.4,23.6,57.4,21.4,56.2,19.3,54.8,17.3,53.3,15.5,51.5,13.8,49.7,12.3,47.7,11.0,45.6,9.9,43.3,8.9,41.0,8.2,38.6,7.5,36.2,7.2,33.7,7.0,31.2,7.0,28.8,7.2,26.3,7.5,23.8,8.2,21.4,8.9,19.0,9.9,16.7,11.0,14.4,12.3,12.3,13.8,10.3,15.5,8.5,17.3,6.7,19.3,5.2,21.4,3.8,23.6,2.6,25.9,1.6,28.3,0.9,30.7,0.4,33.2,0.1,35.7,0.0,38.2,0.2,40.6,0.6,43.0,1.3,45.4,2.2,47.6,3.3,49.8,4.6,51.8,6.1,53.7,7.7]]},
"d":{a:66.0,s:[[57.4,40.3,56.5,42.6,55.5,44.9,54.3,47.1,52.9,49.2,51.4,51.2,49.6,53.0,47.7,54.7,45.7,56.1,43.5,57.4,41.2,58.4,38.8,59.2,36.4,59.7,33.9,59.9,31.4,59.9,28.9,59.6,26.4,59.0,24.1,58.2,21.8,57.1,19.7,55.7,17.7,54.2,15.8,52.5,14.1,50.6,12.6,48.6,11.3,46.5,10.1,44.3,9.2,42.0,8.4,39.6,7.8,37.1,7.3,34.7,7.0,32.2,7.0,29.6,7.1,27.1,7.4,24.6,7.9,22.2,8.5,19.7,9.4,17.4,10.4,15.1,11.7,12.9,13.0,10.8,14.6,8.8,16.3,7.0,18.2,5.3,20.3,3.9,22.4,2.6,24.7,1.6,27.1,0.8,29.6,0.3,32.1,0.1,34.6,0.1,37.1,0.4,39.5,1.0,41.9,1.8,44.2,2.9,46.3,4.3,48.3,5.8,50.1,7.5,51.8,9.4,53.3,11.4,54.7,13.5,55.8,15.7,56.8,18.0,57.6,20.4,58.2,22.9,58.6,25.3,58.9,27.8,58.9,30.4,58.8,32.9,58.5,35.4,58.0,37.8,57.4,40.3],[59.0,100.0,59.0,97.5,59.0,95.0,59.0,92.5,59.0,90.0,59.0,87.5,59.0,85.0,59.0,82.5,59.0,80.0,59.0,77.5,59.0,75.0,59.0,72.5,59.0,70.0,59.0,67.5,59.0,65.0,59.0,62.5,59.0,60.0,59.0,57.5,59.0,55.0,59.0,52.5,59.0,50.0,59.0,47.5,59.0,45.0,59.0,42.5,59.0,40.0,59.0,37.5,59.0,35.0,59.0,32.5,59.0,30.0,59.0,27.5,59.0,25.0,59.0,22.5,59.0,20.0,59.0,17.5,59.0,15.0,59.0,12.5,59.0,10.0,59.0,7.5,59.0,5.0,59.0,2.5,59.0,0.0]]},
"e":{a:66.0,s:[[7.0,31.0,9.5,31.0,12.0,31.0,14.5,31.0,17.0,31.0,19.5,31.0,22.0,31.0,24.5,31.0,27.0,31.0,29.5,31.0,32.0,31.0,34.5,31.0,37.0,31.0,39.5,31.0,42.0,31.0,44.5,31.0,47.0,31.0,49.5,31.0,52.0,31.0,54.5,31.0,57.0,31.0,59.0,30.5,58.9,32.0,58.7,34.5,58.3,37.0,57.7,39.4,56.9,41.8,55.9,44.1,54.8,46.3,53.5,48.4,52.0,50.4,50.4,52.3,48.5,54.0,46.6,55.6,44.5,56.9,42.2,58.0,39.9,58.9,37.5,59.5,35.0,59.9,32.5,60.0,30.0,59.8,27.6,59.3,25.2,58.6,22.9,57.6,20.7,56.4,18.6,55.0,16.7,53.3,15.0,51.6,13.4,49.6,11.9,47.6,10.7,45.4,9.7,43.2,8.8,40.8,8.1,38.4,7.5,36.0,7.2,33.5,7.0,31.0,7.1,28.5,7.3,26.0,7.6,23.5,8.2,21.1,8.9,18.7,9.9,16.4,11.0,14.2,12.2,12.0,13.7,10.0,15.3,8.1,17.1,6.3,19.0,4.8,21.1,3.4,23.3,2.2,25.6,1.3,28.0,0.6,30.5,0.2,33.0,0.0,35.5,0.1,37.9,0.6,40.3,1.3,42.7,2.2,44.9,3.4,46.9,4.7,48.9,6.3,50.7,8.0,52.3,9.9]]},
"f":{a:59.8,s:[[52.8,93.6,51.0,95.4,49.0,96.9,46.9,98.2,44.5,99.1,42.1,99.7,39.6,100.0,37.1,99.9,34.6,99.4,32.2,98.7,29.9,97.5,27.9,96.1,26.0,94.4,24.4,92.5,23.1,90.4,22.1,88.0,21.4,85.6,21.1,83.1,21.0,80.6,21.0,78.1,21.0,75.6,21.0,73.1,21.0,70.5,21.0,68.0,21.0,65.5,21.0,63.0,21.0,60.5,21.0,57.9,21.0,55.4,21.0,52.9,21.0,50.4,21.0,47.9,21.0,45.3,21.0,42.8,21.0,40.3,21.0,37.8,21.0,35.3,21.0,32.8,21.0,30.2,21.0,27.7,21.0,25.2,21.0,22.7,21.0,20.2,21.0,17.6,21.0,15.1,21.0,12.6,21.0,10.1,21.0,7.6,21.0,5.0,21.0,2.5,21.0,0.0],[7.0,60.0,9.4,60.0,11.9,60.0,14.3,60.0,16.7,60.0,19.1,60.0,21.6,60.0,24.0,60.0,26.4,60.0,28.9,60.0,31.3,60.0,33.7,60.0,36.1,60.0,38.6,60.0,41.0,60.0]]},
"g":{a:66.0,s:[[57.4,40.3,56.5,42.6,55.5,44.9,54.3,47.1,52.9,49.2,51.4,51.2,49.6,53.0,47.7,54.7,45.7,56.1,43.5,57.4,41.2,58.4,38.8,59.2,36.4,59.7,33.9,59.9,31.4,59.9,28.9,59.6,26.4,59.0,24.1,58.2,21.8,57.1,19.7,55.7,17.7,54.2,15.8,52.5,14.1,50.6,12.6,48.6,11.3,46.5,10.1,44.3,9.2,42.0,8.4,39.6,7.8,37.1,7.3,34.7,7.0,32.2,7.0,29.6,7.1,27.1,7.4,24.6,7.9,22.2,8.5,19.7,9.4,17.4,10.4,15.1,11.7,12.9,13.0,10.8,14.6,8.8,16.3,7.0,18.2,5.3,20.3,3.9,22.4,2.6,24.7,1.6,27.1,0.8,29.6,0.3,32.1,0.1,34.6,0.1,37.1,0.4,39.5,1.0,41.9,1.8,44.2,2.9,46.3,4.3,48.3,5.8,50.1,7.5,51.8,9.4,53.3,11.4,54.7,13.5,55.8,15.7,56.8,18.0,57.6,20.4,58.2,22.9,58.6,25.3,58.9,27.8,58.9,30.4,58.8,32.9,58.5,35.4,58.0,37.8,57.4,40.3],[59.0,60.0,59.0,57.5,59.0,55.0,59.0,52.6,59.0,50.1,59.0,47.6,59.0,45.1,59.0,42.6,59.0,40.2,59.0,37.7,59.0,35.2,59.0,32.7,59.0,30.2,59.0,27.8,59.0,25.3,59.0,22.8,59.0,20.3,59.0,17.8,59.0,15.4,59.0,12.9,59.0,10.4,59.0,7.9,59.0,5.4,59.0,3.0,59.0,0.5,59.0,-2.0,59.0,-4.5,59.0,-7.0,59.0,-9.4,59.0,-11.9,59.0,-14.4,58.8,-16.9,58.4,-19.3,57.8,-21.7,57.0,-24.1,56.0,-26.3,54.7,-28.5,53.3,-30.5,51.6,-32.3,49.7,-33.9,47.6,-35.3,45.4,-36.4,43.1,-37.2,40.7,-37.8,38.2,-38.0,35.8,-37.8,33.3,-37.4,31.0,-36.6,28.7,-35.5,26.6,-34.2,24.7,-32.6,23.0,-30.8,21.5,-28.9,20.2,-26.8,19.1,-24.5,18.2,-22.2]]},
"h":{a:58.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,36.0,7.1,38.5,7.5,41.0,8.1,43.4,8.9,45.8,10.0,48.1,11.3,50.3,12.8,52.3,14.6,54.1,16.5,55.7,18.6,57.1,20.8,58.2,23.2,59.1,25.6,59.7,28.1,59.9,30.6,59.9,33.1,59.6,35.6,58.9,37.9,58.0,40.1,56.7,42.1,55.3,44.0,53.6,45.6,51.7,47.1,49.6,48.3,47.4,49.3,45.1,50.1,42.7,50.6,40.3,50.9,37.8,51.0,35.2,51.0,32.7,51.0,30.2,51.0,27.7,51.0,25.2,51.0,22.7,51.0,20.1,51.0,17.6,51.0,15.1,51.0,12.6,51.0,10.1,51.0,7.6,51.0,5.0,51.0,2.5,51.0,0.0]]},
"i":{a:14.0,s:[[7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,84.0,7.0,82.0,7.0,80.0]]},
"j":{a:44.5,s:[[37.5,60.0,37.5,57.5,37.5,55.0,37.5,52.5,37.5,50.0,37.5,47.5,37.5,45.1,37.5,42.6,37.5,40.1,37.5,37.6,37.5,35.1,37.5,32.6,37.5,30.1,37.5,27.6,37.5,25.1,37.5,22.6,37.5,20.1,37.5,17.6,37.5,15.2,37.5,12.7,37.5,10.2,37.5,7.7,37.5,5.2,37.5,2.7,37.5,0.2,37.5,-2.3,37.5,-4.8,37.5,-7.3,37.5,-9.8,37.5,-12.3,37.5,-14.7,37.3,-17.2,36.9,-19.7,36.3,-22.1,35.5,-24.5,34.5,-26.7,33.3,-28.9,31.8,-30.9,30.0,-32.6,28.0,-34.1,25.8,-35.2,23.4,-35.8,20.9,-36.0,18.4,-35.6,16.1,-34.7,14.0,-33.4,12.1,-31.8,10.5,-29.9,9.1,-27.8,7.9,-25.6,7.0,-23.3],[37.5,84.0,37.5,82.0,37.5,80.0]]},
"k":{a:58.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[47.0,60.0,45.2,58.4,43.4,56.7,41.5,55.1,39.7,53.5,37.9,51.8,36.1,50.2,34.3,48.5,32.5,46.9,30.6,45.3,28.8,43.6,27.0,42.0,25.2,40.4,23.4,38.7,21.5,37.1,19.7,35.5,17.9,33.8,16.1,32.2,14.3,30.5,12.5,28.9,10.6,27.3,8.8,25.6,7.0,24.0],[21.0,36.0,22.6,34.1,24.2,32.2,25.7,30.3,27.3,28.4,28.9,26.5,30.5,24.6,32.1,22.7,33.6,20.8,35.2,18.9,36.8,17.1,38.4,15.2,39.9,13.3,41.5,11.4,43.1,9.5,44.7,7.6,46.3,5.7,47.8,3.8,49.4,1.9,51.0,0.0]]},
"l":{a:14.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0]]},
"m":{a:86.0,s:[[7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,40.0,7.2,42.5,7.6,44.9,8.3,47.3,9.2,49.6,10.5,51.8,12.0,53.8,13.7,55.6,15.7,57.1,17.8,58.3,20.2,59.2,22.6,59.8,25.1,60.0,27.5,59.8,30.0,59.2,32.3,58.3,34.4,57.0,36.4,55.5,38.1,53.7,39.6,51.7,40.8,49.5,41.8,47.2,42.4,44.8,42.9,42.4,43.0,39.9,43.0,37.4,43.0,34.9,43.0,32.4,43.0,29.9,43.0,27.4,43.0,24.9,43.0,22.4,43.0,19.9,43.0,17.4,43.0,15.0,43.0,12.5,43.0,10.0,43.0,7.5,43.0,5.0,43.0,2.5,43.0,0.0],[43.0,40.0,43.2,42.5,43.6,44.9,44.3,47.3,45.2,49.6,46.5,51.8,48.0,53.8,49.7,55.6,51.7,57.1,53.8,58.3,56.2,59.2,58.6,59.8,61.1,60.0,63.5,59.8,66.0,59.2,68.3,58.3,70.4,57.0,72.4,55.5,74.1,53.7,75.6,51.7,76.8,49.5,77.8,47.2,78.4,44.8,78.9,42.4,79.0,39.9,79.0,37.4,79.0,34.9,79.0,32.4,79.0,29.9,79.0,27.4,79.0,24.9,79.0,22.4,79.0,19.9,79.0,17.4,79.0,15.0,79.0,12.5,79.0,10.0,79.0,7.5,79.0,5.0,79.0,2.5,79.0,0.0]]},
"n":{a:58.0,s:[[7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,37.0,7.1,39.5,7.5,42.0,8.2,44.4,9.1,46.7,10.2,48.9,11.6,51.0,13.2,53.0,15.0,54.7,17.0,56.2,19.1,57.5,21.4,58.5,23.8,59.3,26.2,59.8,28.7,60.0,31.2,59.9,33.7,59.5,36.1,58.8,38.4,57.8,40.6,56.5,42.6,55.1,44.4,53.4,46.1,51.5,47.5,49.4,48.7,47.2,49.6,44.9,50.3,42.5,50.8,40.0,51.0,37.6,51.0,35.1,51.0,32.5,51.0,30.0,51.0,27.5,51.0,25.0,51.0,22.5,51.0,20.0,51.0,17.5,51.0,15.0,51.0,12.5,51.0,10.0,51.0,7.5,51.0,5.0,51.0,2.5,51.0,0.0]]},
"o":{a:69.9,s:[[35.0,60.0,32.5,59.9,30.0,59.5,27.6,58.9,25.2,58.1,23.0,57.1,20.8,55.9,18.7,54.4,16.8,52.8,15.1,51.0,13.5,49.1,12.0,47.1,10.7,45.0,9.6,42.7,8.7,40.4,8.0,38.0,7.5,35.6,7.1,33.1,7.0,30.6,7.1,28.1,7.3,25.6,7.7,23.2,8.3,20.8,9.2,18.4,10.2,16.1,11.4,13.9,12.7,11.8,14.2,9.9,15.9,8.0,17.8,6.4,19.8,4.9,21.9,3.5,24.1,2.4,26.4,1.4,28.8,0.8,31.2,0.3,33.7,0.1,36.2,0.1,38.7,0.3,41.1,0.8,43.5,1.4,45.9,2.4,48.1,3.5,50.2,4.9,52.2,6.4,54.0,8.0,55.7,9.9,57.2,11.8,58.6,13.9,59.8,16.1,60.8,18.4,61.6,20.8,62.2,23.2,62.6,25.6,62.9,28.1,62.9,30.6,62.8,33.1,62.5,35.6,61.9,38.0,61.2,40.4,60.3,42.7,59.2,45.0,57.9,47.1,56.5,49.1,54.9,51.0,53.1,52.8,51.2,54.4,49.2,55.9,47.0,57.1,44.7,58.1,42.3,58.9,39.9,59.5,37.5,59.9,35.0,60.0]]},
"p":{a:63.9,s:[[7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0,7.0,-2.5,7.0,-5.0,7.0,-7.5,7.0,-10.0,7.0,-12.5,7.0,-15.0,7.0,-17.5,7.0,-20.0,7.0,-22.5,7.0,-25.0,7.0,-27.5,7.0,-30.0,7.0,-32.5,7.0,-35.0,7.0,-37.5,7.0,-40.0],[7.0,30.0,7.1,32.5,7.4,35.0,7.8,37.5,8.4,39.9,9.2,42.3,10.2,44.6,11.3,46.8,12.7,48.9,14.2,51.0,15.8,52.8,17.6,54.5,19.6,56.1,21.8,57.4,24.0,58.4,26.4,59.2,28.9,59.7,31.4,60.0,33.9,59.9,36.4,59.5,38.8,58.8,41.1,57.9,43.3,56.7,45.4,55.3,47.3,53.7,49.0,51.9,50.6,50.0,52.0,47.9,53.3,45.7,54.3,43.4,55.2,41.1,55.9,38.7,56.5,36.2,56.8,33.8,56.9,31.3,56.9,28.7,56.8,26.2,56.5,23.8,55.9,21.3,55.2,18.9,54.3,16.6,53.3,14.3,52.0,12.1,50.6,10.0,49.0,8.1,47.3,6.3,45.4,4.7,43.3,3.3,41.1,2.1,38.8,1.2,36.4,0.5,33.9,0.1,31.4,0.0,28.9,0.3,26.4,0.8,24.0,1.6,21.8,2.6,19.6,3.9,17.6,5.5,15.8,7.2,14.2,9.0,12.7,11.1,11.3,13.2,10.2,15.4,9.2,17.7,8.4,20.1,7.8,22.5,7.4,25.0,7.1,27.5,7.0,30.0]]},
"q":{a:78.0,s:[[57.4,40.3,56.5,42.6,55.5,44.9,54.3,47.1,52.9,49.2,51.4,51.2,49.6,53.0,47.7,54.7,45.7,56.1,43.5,57.4,41.2,58.4,38.8,59.2,36.4,59.7,33.9,59.9,31.4,59.9,28.9,59.6,26.4,59.0,24.1,58.2,21.8,57.1,19.7,55.7,17.7,54.2,15.8,52.5,14.1,50.6,12.6,48.6,11.3,46.5,10.1,44.3,9.2,42.0,8.4,39.6,7.8,37.1,7.3,34.7,7.0,32.2,7.0,29.6,7.1,27.1,7.4,24.6,7.9,22.2,8.5,19.7,9.4,17.4,10.4,15.1,11.7,12.9,13.0,10.8,14.6,8.8,16.3,7.0,18.2,5.3,20.3,3.9,22.4,2.6,24.7,1.6,27.1,0.8,29.6,0.3,32.1,0.1,34.6,0.1,37.1,0.4,39.5,1.0,41.9,1.8,44.2,2.9,46.3,4.3,48.3,5.8,50.1,7.5,51.8,9.4,53.3,11.4,54.7,13.5,55.8,15.7,56.8,18.0,57.6,20.4,58.2,22.9,58.6,25.3,58.9,27.8,58.9,30.4,58.8,32.9,58.5,35.4,58.0,37.8,57.4,40.3],[59.0,60.0,59.0,57.5,59.0,55.1,59.0,52.6,59.0,50.1,59.0,47.6,59.0,45.2,59.0,42.7,59.0,40.2,59.0,37.7,59.0,35.3,59.0,32.8,59.0,30.3,59.0,27.8,59.0,25.4,59.0,22.9,59.0,20.4,59.0,17.9,59.0,15.5,59.0,13.0,59.0,10.5,59.0,8.0,59.0,5.6,59.0,3.1,59.0,0.6,59.0,-1.9,59.0,-4.3,59.0,-6.8,59.0,-9.3,59.0,-11.8,59.0,-14.2,59.0,-16.7,59.0,-19.2,59.0,-21.7,59.0,-24.1,59.0,-26.6,59.0,-29.1,59.0,-31.6,60.7,-33.1,62.7,-34.5,64.8,-35.9,66.9,-37.3,68.9,-38.6,71.0,-40.0]]},
"r":{a:51.6,s:[[7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,36.0,7.1,38.6,7.5,41.1,8.1,43.6,9.0,46.0,10.1,48.3,11.4,50.4,13.0,52.5,14.8,54.3,16.8,55.9,18.9,57.3,21.2,58.4,23.6,59.2,26.1,59.8,28.7,60.0,31.2,59.8,33.7,59.4,36.2,58.7,38.5,57.6,40.7,56.3,42.7,54.8,44.6,53.0]]},
"s":{a:57.9,s:[[45.2,53.6,43.3,55.2,41.3,56.6,39.1,57.7,36.7,58.6,34.4,59.3,31.9,59.7,29.4,59.9,27.0,60.0,24.5,59.8,22.0,59.4,19.6,58.8,17.3,57.9,15.1,56.8,13.0,55.5,11.1,53.9,9.5,52.0,8.2,49.9,7.3,47.6,7.0,45.1,7.3,42.6,8.1,40.3,9.3,38.2,10.9,36.3,12.8,34.7,14.9,33.3,17.1,32.2,19.4,31.3,21.8,30.7,24.3,30.3,26.7,30.0,29.2,30.0,31.7,29.8,34.2,29.4,36.6,28.9,38.9,28.2,41.2,27.2,43.5,26.1,45.5,24.7,47.4,23.1,49.0,21.2,50.1,19.0,50.9,16.6,50.9,14.2,50.4,11.7,49.4,9.5,47.9,7.5,46.1,5.8,44.1,4.3,42.0,3.1,39.7,2.1,37.3,1.3,34.9,0.7,32.5,0.3,30.0,0.1,27.5,0.0,25.0,0.1,22.6,0.4,20.1,0.9,17.8,1.6,15.4,2.5,13.2,3.5,11.1,4.9,9.2,6.4]]},
"t":{a:51.0,s:[[21.0,88.0,21.0,85.5,21.0,83.0,21.0,80.4,21.0,77.9,21.0,75.4,21.0,72.9,21.0,70.4,21.0,67.9,21.0,65.3,21.0,62.8,21.0,60.3,21.0,57.8,21.0,55.3,21.0,52.8,21.0,50.2,21.0,47.7,21.0,45.2,21.0,42.7,21.0,40.2,21.0,37.6,21.0,35.1,21.0,32.6,21.0,30.1,21.0,27.6,21.0,25.1,21.0,22.5,21.0,20.0,21.0,17.5,21.0,15.0,21.1,12.5,21.6,10.0,22.5,7.7,23.9,5.5,25.6,3.7,27.6,2.2,29.8,1.0,32.2,0.3,34.7,0.0,37.2,0.2,39.6,0.8,41.9,1.9,44.0,3.3],[7.0,60.0,9.5,60.0,11.9,60.0,14.4,60.0,16.8,60.0,19.3,60.0,21.8,60.0,24.2,60.0,26.7,60.0,29.2,60.0,31.6,60.0,34.1,60.0,36.5,60.0,39.0,60.0]]},
"u":{a:58.0,s:[[7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.1,20.0,7.5,17.5,8.1,15.1,9.0,12.8,10.2,10.6,11.7,8.5,13.3,6.6,15.1,5.0,17.2,3.5,19.3,2.3,21.6,1.3,24.0,0.6,26.5,0.2,29.0,0.0,31.5,0.2,34.0,0.6,36.4,1.3,38.7,2.3,40.8,3.5,42.9,5.0,44.7,6.6,46.3,8.5,47.8,10.6,49.0,12.8,49.9,15.1,50.5,17.5,50.9,20.0,51.0,22.5,51.0,25.0,51.0,27.5,51.0,30.0,51.0,32.5,51.0,35.0,51.0,37.5,51.0,40.0,51.0,42.5,51.0,45.0,51.0,47.5,51.0,50.0,51.0,52.5,51.0,55.0,51.0,57.5,51.0,60.0],[51.0,60.0,51.0,57.5,51.0,55.0,51.0,52.5,51.0,50.0,51.0,47.5,51.0,45.0,51.0,42.5,51.0,40.0,51.0,37.5,51.0,35.0,51.0,32.5,51.0,30.0,51.0,27.5,51.0,25.0,51.0,22.5,51.0,20.0,51.0,17.5,51.0,15.0,51.0,12.5,51.0,10.0,51.0,7.5,51.0,5.0,51.0,2.5,51.0,0.0]]},
"v":{a:62.0,s:[[7.0,60.0,7.9,57.7,8.8,55.4,9.8,53.1,10.7,50.8,11.6,48.5,12.5,46.2,13.5,43.8,14.4,41.5,15.3,39.2,16.2,36.9,17.2,34.6,18.1,32.3,19.0,30.0,19.9,27.7,20.8,25.4,21.8,23.1,22.7,20.8,23.6,18.5,24.5,16.2,25.5,13.8,26.4,11.5,27.3,9.2,28.2,6.9,29.2,4.6,30.1,2.3,31.0,0.0,31.9,2.3,32.8,4.6,33.8,6.9,34.7,9.2,35.6,11.5,36.5,13.8,37.5,16.2,38.4,18.5,39.3,20.8,40.2,23.1,41.2,25.4,42.1,27.7,43.0,30.0,43.9,32.3,44.8,34.6,45.8,36.9,46.7,39.2,47.6,41.5,48.5,43.8,49.5,46.2,50.4,48.5,51.3,50.8,52.2,53.1,53.2,55.4,54.1,57.7,55.0,60.0]]},
"w":{a:78.0,s:[[7.0,60.0,7.6,57.6,8.3,55.2,8.9,52.7,9.6,50.3,10.2,47.9,10.9,45.5,11.5,43.1,12.2,40.6,12.8,38.2,13.5,35.8,14.1,33.4,14.7,30.9,15.4,28.5,16.0,26.1,16.7,23.7,17.3,21.3,18.0,18.8,18.6,16.4,19.3,14.0,19.9,11.6,20.6,9.2,21.2,6.7,21.8,4.3,22.5,1.9,23.2,0.5,23.9,2.9,24.6,5.3,25.4,7.7,26.1,10.1,26.8,12.5,27.6,14.9,28.3,17.3,29.1,19.7,29.8,22.1,30.5,24.5,31.3,26.9,32.0,29.3,32.7,31.6,33.5,34.0,34.2,36.4,34.9,38.8,35.7,41.2,36.4,43.6,37.2,46.0,37.9,48.4,38.6,50.8,39.4,50.8,40.1,48.4,40.8,46.0,41.6,43.6,42.3,41.2,43.1,38.8,43.8,36.4,44.5,34.0,45.3,31.6,46.0,29.3,46.7,26.9,47.5,24.5,48.2,22.1,48.9,19.7,49.7,17.3,50.4,14.9,51.2,12.5,51.9,10.1,52.6,7.7,53.4,5.3,54.1,2.9,54.8,0.5,55.5,1.9,56.2,4.3,56.8,6.7,57.4,9.2,58.1,11.6,58.7,14.0,59.4,16.4,60.0,18.8,60.7,21.3,61.3,23.7,62.0,26.1,62.6,28.5,63.3,30.9,63.9,33.4,64.5,35.8,65.2,38.2,65.8,40.6,66.5,43.1,67.1,45.5,67.8,47.9,68.4,50.3,69.1,52.7,69.7,55.2,70.4,57.6,71.0,60.0]]},
"x":{a:60.0,s:[[7.0,60.0,8.5,58.0,10.1,56.0,11.6,54.0,13.1,52.0,14.7,50.0,16.2,48.0,17.7,46.0,19.3,44.0,20.8,42.0,22.3,40.0,23.9,38.0,25.4,36.0,26.9,34.0,28.5,32.0,30.0,30.0,31.5,28.0,33.1,26.0,34.6,24.0,36.1,22.0,37.7,20.0,39.2,18.0,40.7,16.0,42.3,14.0,43.8,12.0,45.3,10.0,46.9,8.0,48.4,6.0,49.9,4.0,51.5,2.0,53.0,0.0],[53.0,60.0,51.5,58.0,49.9,56.0,48.4,54.0,46.9,52.0,45.3,50.0,43.8,48.0,42.3,46.0,40.7,44.0,39.2,42.0,37.7,40.0,36.1,38.0,34.6,36.0,33.1,34.0,31.5,32.0,30.0,30.0,28.5,28.0,26.9,26.0,25.4,24.0,23.9,22.0,22.3,20.0,20.8,18.0,19.3,16.0,17.7,14.0,16.2,12.0,14.7,10.0,13.1,8.0,11.6,6.0,10.1,4.0,8.5,2.0,7.0,0.0]]},
"y":{a:64.0,s:[[7.0,60.0,8.0,57.8,9.0,55.5,10.0,53.3,11.0,51.0,12.0,48.8,13.0,46.6,14.0,44.3,15.0,42.1,16.0,39.8,17.0,37.6,18.0,35.4,19.0,33.1,20.0,30.9,21.0,28.6,22.0,26.4,23.0,24.2,24.0,21.9,25.0,19.7,26.0,17.4,27.0,15.2,28.0,13.0,29.0,10.7,30.0,8.5,31.0,6.2,32.0,4.0],[57.0,60.0,56.2,57.7,55.3,55.3,54.5,53.0,53.7,50.7,52.8,48.4,52.0,46.0,51.1,43.7,50.3,41.4,49.5,39.1,48.6,36.7,47.8,34.4,47.0,32.1,46.1,29.8,45.3,27.4,44.4,25.1,43.6,22.8,42.8,20.5,41.9,18.1,41.1,15.8,40.3,13.5,39.4,11.2,38.6,8.8,37.7,6.5,36.9,4.2,36.1,1.9,35.2,-0.5,34.4,-2.8,33.6,-5.1,32.7,-7.4,31.9,-9.8,31.0,-12.1,30.2,-14.4,29.4,-16.7,28.5,-19.1,27.7,-21.4,26.9,-23.7,26.0,-26.0,25.2,-28.4,24.3,-30.7,23.5,-33.0,22.7,-35.3,21.8,-37.7,21.0,-40.0]]},
"z":{a:62.0,s:[[7.0,60.0,9.5,60.0,12.0,60.0,14.5,60.0,17.0,60.0,19.5,60.0,22.0,60.0,24.5,60.0,27.0,60.0,29.4,60.0,31.9,60.0,34.4,60.0,36.9,60.0,39.4,60.0,41.9,60.0,44.4,60.0,46.9,60.0,49.4,60.0,51.9,60.0,52.2,58.9,50.6,56.9,49.1,54.9,47.6,53.0,46.1,51.0,44.6,49.0,43.0,47.0,41.5,45.0,40.0,43.1,38.5,41.1,37.0,39.1,35.5,37.1,33.9,35.1,32.4,33.2,30.9,31.2,29.4,29.2,27.9,27.2,26.4,25.2,24.8,23.3,23.3,21.3,21.8,19.3,20.3,17.3,18.8,15.4,17.3,13.4,15.7,11.4,14.2,9.4,12.7,7.4,11.2,5.5,9.7,3.5,8.1,1.5,7.6,0.0,10.1,0.0,12.6,0.0,15.1,0.0,17.6,0.0,20.1,0.0,22.6,0.0,25.1,0.0,27.6,0.0,30.1,0.0,32.6,0.0,35.0,0.0,37.5,0.0,40.0,0.0,42.5,0.0,45.0,0.0,47.5,0.0,50.0,0.0,52.5,0.0,55.0,0.0]]},
"A":{a:74.0,s:[[37.0,100.0,36.3,97.6,35.6,95.2,34.9,92.9,34.1,90.5,33.4,88.1,32.7,85.7,32.0,83.3,31.3,81.0,30.6,78.6,29.9,76.2,29.1,73.8,28.4,71.4,27.7,69.0,27.0,66.7,26.3,64.3,25.6,61.9,24.9,59.5,24.1,57.1,23.4,54.8,22.7,52.4,22.0,50.0,21.3,47.6,20.6,45.2,19.9,42.9,19.1,40.5,18.4,38.1,17.7,35.7,17.0,33.3,16.3,31.0,15.6,28.6,14.9,26.2,14.1,23.8,13.4,21.4,12.7,19.0,12.0,16.7,11.3,14.3,10.6,11.9,9.9,9.5,9.1,7.1,8.4,4.8,7.7,2.4,7.0,-0.0],[37.0,100.0,37.7,97.6,38.4,95.2,39.1,92.9,39.9,90.5,40.6,88.1,41.3,85.7,42.0,83.3,42.7,81.0,43.4,78.6,44.1,76.2,44.9,73.8,45.6,71.4,46.3,69.0,47.0,66.7,47.7,64.3,48.4,61.9,49.1,59.5,49.9,57.1,50.6,54.8,51.3,52.4,52.0,50.0,52.7,47.6,53.4,45.2,54.1,42.9,54.9,40.5,55.6,38.1,56.3,35.7,57.0,33.3,57.7,31.0,58.4,28.6,59.1,26.2,59.9,23.8,60.6,21.4,61.3,19.0,62.0,16.7,62.7,14.3,63.4,11.9,64.1,9.5,64.9,7.1,65.6,4.8,66.3,2.4,67.0,-0.0],[19.0,36.0,21.6,36.0,24.1,36.0,26.7,36.0,29.3,36.0,31.9,36.0,34.4,36.0,37.0,36.0,39.6,36.0,42.1,36.0,44.7,36.0,47.3,36.0,49.9,36.0,52.4,36.0,55.0,36.0]]},
"B":{a:67.9,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,9.5,100.0,12.0,100.0,14.6,100.0,17.1,100.0,19.6,100.0,22.1,100.0,24.6,100.0,27.1,100.0,29.7,100.0,32.2,99.9,34.7,99.7,37.1,99.2,39.5,98.4,41.8,97.4,44.0,96.1,46.0,94.7,47.9,93.0,49.6,91.1,51.1,89.1,52.3,86.9,53.4,84.6,54.1,82.2,54.7,79.8,54.9,77.3,54.9,74.7,54.7,72.2,54.1,69.8,53.4,67.4,52.3,65.1,51.1,62.9,49.6,60.9,47.9,59.0,46.0,57.3,44.0,55.9,41.8,54.6,39.5,53.6,37.1,52.8,34.7,52.3,32.2,52.1,29.7,52.0,27.1,52.0,24.6,52.0,22.1,52.0,19.6,52.0,17.1,52.0,14.6,52.0,12.0,52.0,9.5,52.0,7.0,52.0],[7.0,52.0,9.5,52.0,12.0,52.0,14.5,52.0,17.0,52.0,19.4,52.0,21.9,52.0,24.4,52.0,26.9,52.0,29.4,52.0,31.9,52.0,34.4,51.9,36.8,51.7,39.3,51.3,41.7,50.7,44.0,49.9,46.3,48.8,48.5,47.6,50.5,46.2,52.5,44.7,54.2,42.9,55.8,41.0,57.3,39.0,58.5,36.8,59.4,34.5,60.2,32.1,60.7,29.7,60.9,27.2,60.9,24.8,60.7,22.3,60.2,19.9,59.4,17.5,58.5,15.2,57.3,13.0,55.8,11.0,54.2,9.1,52.5,7.3,50.5,5.8,48.5,4.4,46.3,3.2,44.0,2.1,41.7,1.3,39.3,0.7,36.8,0.3,34.4,0.1,31.9,0.0,29.4,0.0,26.9,0.0,24.4,0.0,21.9,0.0,19.4,0.0,17.0,0.0,14.5,0.0,12.0,0.0,9.5,0.0,7.0,0.0]]},
"C":{a:77.4,s:[[70.4,87.2,68.7,89.0,66.9,90.8,65.0,92.4,63.0,93.9,61.0,95.3,58.8,96.5,56.5,97.6,54.2,98.4,51.8,99.1,49.3,99.6,46.8,99.9,44.3,100.0,41.8,99.8,39.4,99.4,36.9,98.9,34.6,98.0,32.3,97.1,30.0,95.9,27.9,94.6,25.8,93.2,23.9,91.6,22.1,89.9,20.4,88.1,18.8,86.2,17.3,84.2,15.9,82.1,14.6,80.0,13.4,77.8,12.3,75.5,11.3,73.2,10.4,70.9,9.7,68.5,9.0,66.1,8.4,63.6,7.9,61.2,7.6,58.7,7.3,56.2,7.1,53.7,7.0,51.2,7.0,48.8,7.1,46.3,7.3,43.8,7.6,41.3,7.9,38.8,8.4,36.4,9.0,33.9,9.7,31.5,10.4,29.1,11.3,26.8,12.3,24.5,13.4,22.2,14.6,20.0,15.9,17.9,17.3,15.8,18.8,13.8,20.4,11.9,22.1,10.1,23.9,8.4,25.8,6.8,27.9,5.4,30.0,4.1,32.3,2.9,34.6,2.0,36.9,1.1,39.4,0.6,41.8,0.2,44.3,0.0,46.8,0.1,49.3,0.4,51.8,0.9,54.2,1.6,56.5,2.4,58.8,3.5,61.0,4.7,63.0,6.1,65.0,7.6,66.9,9.2,68.7,11.0,70.4,12.8]]},
"D":{a:74.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,9.5,100.0,12.0,100.0,14.4,100.0,16.9,100.0,19.4,100.0,21.9,99.9,24.4,99.8,26.8,99.5,29.3,99.1,31.7,98.6,34.1,97.9,36.4,97.0,38.7,96.1,40.9,95.0,43.1,93.8,45.2,92.5,47.2,91.0,49.2,89.5,51.0,87.8,52.8,86.1,54.5,84.2,56.0,82.3,57.5,80.3,58.9,78.3,60.2,76.1,61.3,73.9,62.4,71.7,63.3,69.4,64.2,67.1,64.9,64.7,65.5,62.3,66.1,59.9,66.4,57.4,66.8,55.0,66.9,52.5,67.0,50.0,66.9,47.5,66.8,45.0,66.4,42.6,66.1,40.1,65.5,37.7,64.9,35.3,64.2,32.9,63.3,30.6,62.4,28.3,61.3,26.1,60.2,23.9,58.9,21.7,57.5,19.7,56.0,17.7,54.5,15.8,52.8,13.9,51.0,12.2,49.2,10.5,47.2,9.0,45.2,7.5,43.1,6.2,40.9,5.0,38.7,3.9,36.4,3.0,34.1,2.1,31.7,1.4,29.3,0.9,26.8,0.5,24.4,0.2,21.9,0.1,19.4,0.0,16.9,0.0,14.4,0.0,12.0,0.0,9.5,0.0,7.0,0.0]]},
"E":{a:64.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,9.5,100.0,12.0,100.0,14.5,100.0,17.0,100.0,19.5,100.0,22.0,100.0,24.5,100.0,27.0,100.0,29.5,100.0,32.0,100.0,34.5,100.0,37.0,100.0,39.5,100.0,42.0,100.0,44.5,100.0,47.0,100.0,49.5,100.0,52.0,100.0,54.5,100.0,57.0,100.0],[7.0,52.0,9.5,52.0,12.0,52.0,14.5,52.0,17.0,52.0,19.5,52.0,22.0,52.0,24.5,52.0,27.0,52.0,29.5,52.0,32.0,52.0,34.5,52.0,37.0,52.0,39.5,52.0,42.0,52.0,44.5,52.0,47.0,52.0],[7.0,0.0,9.5,0.0,12.0,0.0,14.5,0.0,17.0,0.0,19.5,0.0,22.0,0.0,24.5,0.0,27.0,0.0,29.5,0.0,32.0,0.0,34.5,0.0,37.0,0.0,39.5,0.0,42.0,0.0,44.5,0.0,47.0,0.0,49.5,0.0,52.0,0.0,54.5,0.0,57.0,0.0]]},
"F":{a:62.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,9.5,100.0,12.1,100.0,14.6,100.0,17.1,100.0,19.6,100.0,22.2,100.0,24.7,100.0,27.2,100.0,29.7,100.0,32.3,100.0,34.8,100.0,37.3,100.0,39.8,100.0,42.4,100.0,44.9,100.0,47.4,100.0,49.9,100.0,52.5,100.0,55.0,100.0],[7.0,52.0,9.5,52.0,12.1,52.0,14.6,52.0,17.1,52.0,19.7,52.0,22.2,52.0,24.7,52.0,27.3,52.0,29.8,52.0,32.3,52.0,34.9,52.0,37.4,52.0,39.9,52.0,42.5,52.0,45.0,52.0]]},
"G":{a:89.9,s:[[70.4,87.2,68.7,89.0,66.9,90.8,65.1,92.4,63.1,93.9,61.0,95.3,58.8,96.5,56.6,97.6,54.3,98.4,51.9,99.1,49.4,99.6,46.9,99.9,44.5,100.0,42.0,99.8,39.5,99.4,37.1,98.9,34.7,98.1,32.4,97.1,30.2,96.0,28.1,94.7,26.0,93.3,24.1,91.7,22.3,90.1,20.6,88.2,18.9,86.4,17.4,84.4,16.0,82.3,14.7,80.2,13.5,78.0,12.4,75.8,11.5,73.5,10.6,71.1,9.8,68.8,9.1,66.4,8.5,64.0,8.0,61.5,7.6,59.1,7.3,56.6,7.1,54.1,7.0,51.6,7.0,49.1,7.1,46.6,7.2,44.2,7.5,41.7,7.9,39.2,8.4,36.8,8.9,34.3,9.6,31.9,10.3,29.6,11.2,27.2,12.1,24.9,13.2,22.7,14.3,20.4,15.6,18.3,17.0,16.2,18.5,14.2,20.0,12.3,21.7,10.5,23.5,8.8,25.4,7.1,27.5,5.7,29.5,4.3,31.8,3.2,34.0,2.2,36.4,1.3,38.8,0.7,41.2,0.3,43.7,0.1,46.2,0.1,48.7,0.3,51.1,0.7,53.5,1.3,55.9,2.2,58.2,3.2,60.4,4.3,62.5,5.7,64.5,7.1,66.4,8.8,68.2,10.5,69.9,12.3,71.4,14.2,73.0,16.2,74.3,18.3,75.6,20.4,76.7,22.7,77.8,24.9,78.7,27.2,79.6,29.5,80.3,31.9,81.0,34.3,81.6,36.8,82.1,39.2,82.4,41.7,82.7,44.1,82.8,46.6,82.9,49.1,81.4,50.0,78.9,50.0,76.4,50.0,73.9,50.0,71.4,50.0,68.9,50.0,66.4,50.0,63.9,50.0,61.4,50.0,58.9,50.0,56.4,50.0,53.9,50.0,51.5,50.0,49.0,50.0]]},
"H":{a:68.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[61.0,100.0,61.0,97.5,61.0,95.0,61.0,92.5,61.0,90.0,61.0,87.5,61.0,85.0,61.0,82.5,61.0,80.0,61.0,77.5,61.0,75.0,61.0,72.5,61.0,70.0,61.0,67.5,61.0,65.0,61.0,62.5,61.0,60.0,61.0,57.5,61.0,55.0,61.0,52.5,61.0,50.0,61.0,47.5,61.0,45.0,61.0,42.5,61.0,40.0,61.0,37.5,61.0,35.0,61.0,32.5,61.0,30.0,61.0,27.5,61.0,25.0,61.0,22.5,61.0,20.0,61.0,17.5,61.0,15.0,61.0,12.5,61.0,10.0,61.0,7.5,61.0,5.0,61.0,2.5,61.0,0.0],[7.0,50.0,9.5,50.0,11.9,50.0,14.4,50.0,16.8,50.0,19.3,50.0,21.7,50.0,24.2,50.0,26.6,50.0,29.1,50.0,31.5,50.0,34.0,50.0,36.5,50.0,38.9,50.0,41.4,50.0,43.8,50.0,46.3,50.0,48.7,50.0,51.2,50.0,53.6,50.0,56.1,50.0,58.5,50.0,61.0,50.0]]},
"I":{a:50.0,s:[[25.0,100.0,25.0,97.5,25.0,95.0,25.0,92.5,25.0,90.0,25.0,87.5,25.0,85.0,25.0,82.5,25.0,80.0,25.0,77.5,25.0,75.0,25.0,72.5,25.0,70.0,25.0,67.5,25.0,65.0,25.0,62.5,25.0,60.0,25.0,57.5,25.0,55.0,25.0,52.5,25.0,50.0,25.0,47.5,25.0,45.0,25.0,42.5,25.0,40.0,25.0,37.5,25.0,35.0,25.0,32.5,25.0,30.0,25.0,27.5,25.0,25.0,25.0,22.5,25.0,20.0,25.0,17.5,25.0,15.0,25.0,12.5,25.0,10.0,25.0,7.5,25.0,5.0,25.0,2.5,25.0,0.0],[7.0,100.0,9.6,100.0,12.1,100.0,14.7,100.0,17.3,100.0,19.9,100.0,22.4,100.0,25.0,100.0,27.6,100.0,30.1,100.0,32.7,100.0,35.3,100.0,37.9,100.0,40.4,100.0,43.0,100.0],[7.0,0.0,9.6,0.0,12.1,0.0,14.7,0.0,17.3,0.0,19.9,0.0,22.4,0.0,25.0,0.0,27.6,0.0,30.1,0.0,32.7,0.0,35.3,0.0,37.9,0.0,40.4,0.0,43.0,0.0]]},
"J":{a:68.0,s:[[43.0,100.0,43.0,97.5,43.0,95.0,43.0,92.5,43.0,90.1,43.0,87.6,43.0,85.1,43.0,82.6,43.0,80.1,43.0,77.6,43.0,75.2,43.0,72.7,43.0,70.2,43.0,67.7,43.0,65.2,43.0,62.7,43.0,60.3,43.0,57.8,43.0,55.3,43.0,52.8,43.0,50.3,43.0,47.8,43.0,45.4,43.0,42.9,43.0,40.4,43.0,37.9,43.0,35.4,43.0,32.9,43.0,30.5,42.9,28.0,42.8,25.5,42.5,23.0,42.1,20.6,41.5,18.2,40.8,15.8,40.0,13.4,39.0,11.2,37.8,9.0,36.5,6.9,34.9,5.0,33.1,3.3,31.1,1.8,28.9,0.7,26.5,0.1,24.0,0.1,21.6,0.6,19.3,1.6,17.2,3.0,15.4,4.6,13.8,6.5,12.4,8.6,11.2,10.8,10.2,13.0,9.3,15.3,8.6,17.7,8.0,20.1,7.6,22.6,7.3,25.0,7.1,27.5,7.0,30.0],[23.0,100.0,25.5,100.0,28.1,100.0,30.6,100.0,33.1,100.0,35.7,100.0,38.2,100.0,40.7,100.0,43.3,100.0,45.8,100.0,48.3,100.0,50.9,100.0,53.4,100.0,55.9,100.0,58.5,100.0,61.0,100.0]]},
"K":{a:68.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[57.0,100.0,55.3,98.1,53.6,96.3,51.8,94.4,50.1,92.6,48.4,90.7,46.7,88.8,44.9,87.0,43.2,85.1,41.5,83.2,39.8,81.4,38.0,79.5,36.3,77.7,34.6,75.8,32.9,73.9,31.1,72.1,29.4,70.2,27.7,68.3,26.0,66.5,24.2,64.6,22.5,62.8,20.8,60.9,19.1,59.0,17.3,57.2,15.6,55.3,13.9,53.4,12.2,51.6,10.4,49.7,8.7,47.9,7.0,46.0],[24.0,63.0,25.3,60.8,26.6,58.7,27.8,56.5,29.1,54.3,30.4,52.1,31.7,50.0,32.9,47.8,34.2,45.6,35.5,43.4,36.8,41.3,38.0,39.1,39.3,36.9,40.6,34.8,41.9,32.6,43.1,30.4,44.4,28.2,45.7,26.1,47.0,23.9,48.2,21.7,49.5,19.6,50.8,17.4,52.1,15.2,53.3,13.0,54.6,10.9,55.9,8.7,57.2,6.5,58.4,4.3,59.7,2.2,61.0,0.0]]},
"L":{a:60.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.4,7.0,89.9,7.0,87.4,7.0,84.9,7.0,82.4,7.0,79.9,7.0,77.3,7.0,74.8,7.0,72.3,7.0,69.8,7.0,67.3,7.0,64.8,7.0,62.2,7.0,59.7,7.0,57.2,7.0,54.7,7.0,52.2,7.0,49.7,7.0,47.1,7.0,44.6,7.0,42.1,7.0,39.6,7.0,37.1,7.0,34.6,7.0,32.0,7.0,29.5,7.0,27.0,7.0,24.5,7.0,22.0,7.0,19.4,7.0,16.9,7.0,14.4,7.0,11.9,7.0,9.4,7.0,6.9,7.0,4.3,7.0,1.8,7.7,0.0,10.2,0.0,12.7,0.0,15.2,0.0,17.8,0.0,20.3,0.0,22.8,0.0,25.3,0.0,27.8,0.0,30.3,0.0,32.9,0.0,35.4,0.0,37.9,0.0,40.4,0.0,42.9,0.0,45.4,0.0,48.0,0.0,50.5,0.0,53.0,0.0]]},
"M":{a:78.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,8.1,97.8,9.3,95.6,10.4,93.4,11.6,91.1,12.7,88.9,13.9,86.7,15.0,84.5,16.1,82.3,17.3,80.1,18.4,77.9,19.6,75.6,20.7,73.4,21.9,71.2,23.0,69.0,24.1,66.8,25.3,64.6,26.4,62.4,27.6,60.1,28.7,57.9,29.9,55.7,31.0,53.5,32.1,51.3,33.3,49.1,34.4,46.9,35.6,44.6,36.7,42.4,37.9,40.2,39.0,38.0,40.1,40.2,41.3,42.4,42.4,44.6,43.6,46.9,44.7,49.1,45.9,51.3,47.0,53.5,48.1,55.7,49.3,57.9,50.4,60.1,51.6,62.4,52.7,64.6,53.9,66.8,55.0,69.0,56.1,71.2,57.3,73.4,58.4,75.6,59.6,77.9,60.7,80.1,61.9,82.3,63.0,84.5,64.1,86.7,65.3,88.9,66.4,91.1,67.6,93.4,68.7,95.6,69.9,97.8,71.0,100.0],[71.0,100.0,71.0,97.5,71.0,95.0,71.0,92.5,71.0,90.0,71.0,87.5,71.0,85.0,71.0,82.5,71.0,80.0,71.0,77.5,71.0,75.0,71.0,72.5,71.0,70.0,71.0,67.5,71.0,65.0,71.0,62.5,71.0,60.0,71.0,57.5,71.0,55.0,71.0,52.5,71.0,50.0,71.0,47.5,71.0,45.0,71.0,42.5,71.0,40.0,71.0,37.5,71.0,35.0,71.0,32.5,71.0,30.0,71.0,27.5,71.0,25.0,71.0,22.5,71.0,20.0,71.0,17.5,71.0,15.0,71.0,12.5,71.0,10.0,71.0,7.5,71.0,5.0,71.0,2.5,71.0,0.0]]},
"N":{a:68.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,8.2,97.8,9.4,95.6,10.6,93.3,11.8,91.1,13.0,88.9,14.2,86.7,15.4,84.4,16.6,82.2,17.8,80.0,19.0,77.8,20.2,75.6,21.4,73.3,22.6,71.1,23.8,68.9,25.0,66.7,26.2,64.4,27.4,62.2,28.6,60.0,29.8,57.8,31.0,55.6,32.2,53.3,33.4,51.1,34.6,48.9,35.8,46.7,37.0,44.4,38.2,42.2,39.4,40.0,40.6,37.8,41.8,35.6,43.0,33.3,44.2,31.1,45.4,28.9,46.6,26.7,47.8,24.4,49.0,22.2,50.2,20.0,51.4,17.8,52.6,15.6,53.8,13.3,55.0,11.1,56.2,8.9,57.4,6.7,58.6,4.4,59.8,2.2,61.0,0.0],[61.0,100.0,61.0,97.5,61.0,95.0,61.0,92.5,61.0,90.0,61.0,87.5,61.0,85.0,61.0,82.5,61.0,80.0,61.0,77.5,61.0,75.0,61.0,72.5,61.0,70.0,61.0,67.5,61.0,65.0,61.0,62.5,61.0,60.0,61.0,57.5,61.0,55.0,61.0,52.5,61.0,50.0,61.0,47.5,61.0,45.0,61.0,42.5,61.0,40.0,61.0,37.5,61.0,35.0,61.0,32.5,61.0,30.0,61.0,27.5,61.0,25.0,61.0,22.5,61.0,20.0,61.0,17.5,61.0,15.0,61.0,12.5,61.0,10.0,61.0,7.5,61.0,5.0,61.0,2.5,61.0,0.0]]},
"O":{a:93.9,s:[[47.0,100.0,44.5,99.8,42.0,99.6,39.5,99.1,37.1,98.4,34.7,97.6,32.5,96.5,30.2,95.4,28.1,94.0,26.1,92.6,24.1,91.0,22.3,89.3,20.5,87.5,18.9,85.6,17.4,83.6,16.0,81.5,14.6,79.4,13.5,77.2,12.3,75.0,11.4,72.6,10.4,70.3,9.7,67.9,9.0,65.5,8.4,63.1,7.9,60.6,7.6,58.1,7.2,55.6,7.1,53.1,7.0,50.6,7.1,48.1,7.2,45.6,7.4,43.1,7.7,40.6,8.2,38.2,8.7,35.7,9.3,33.3,10.1,30.9,10.9,28.5,11.8,26.2,12.9,23.9,14.0,21.7,15.3,19.5,16.7,17.4,18.2,15.4,19.7,13.4,21.4,11.6,23.2,9.8,25.1,8.2,27.1,6.6,29.2,5.3,31.3,4.0,33.6,2.9,35.9,2.0,38.3,1.2,40.8,0.7,43.2,0.2,45.7,0.1,48.2,0.1,50.7,0.2,53.2,0.7,55.6,1.2,58.0,2.0,60.4,2.9,62.6,4.0,64.8,5.3,66.9,6.6,68.8,8.2,70.8,9.8,72.5,11.6,74.2,13.4,75.8,15.4,77.3,17.4,78.6,19.5,79.9,21.7,81.1,23.9,82.1,26.2,83.1,28.5,83.9,30.9,84.6,33.3,85.3,35.7,85.8,38.2,86.2,40.6,86.5,43.1,86.8,45.6,86.9,48.1,86.9,50.6,86.8,53.1,86.7,55.6,86.4,58.1,86.1,60.6,85.5,63.1,85.0,65.5,84.3,67.9,83.5,70.3,82.6,72.6,81.6,75.0,80.5,77.2,79.3,79.4,78.0,81.5,76.6,83.6,75.0,85.6,73.4,87.5,71.6,89.3,69.8,91.0,67.9,92.6,65.8,94.0,63.7,95.4,61.5,96.5,59.2,97.6,56.8,98.4,54.4,99.1,52.0,99.6,49.5,99.8,47.0,100.0]]},
"P":{a:65.9,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,9.5,100.0,12.0,100.0,14.5,100.0,17.0,100.0,19.5,100.0,22.0,100.0,24.5,100.0,27.0,100.0,29.6,100.0,32.1,99.9,34.6,99.8,37.0,99.4,39.5,98.8,41.8,98.0,44.1,96.9,46.3,95.7,48.4,94.3,50.3,92.8,52.1,91.0,53.8,89.1,55.2,87.1,56.4,84.9,57.4,82.6,58.2,80.2,58.7,77.7,58.9,75.3,58.9,72.7,58.7,70.3,58.2,67.8,57.4,65.4,56.4,63.1,55.2,60.9,53.8,58.9,52.1,57.0,50.3,55.2,48.4,53.7,46.3,52.3,44.1,51.1,41.8,50.0,39.5,49.2,37.0,48.6,34.6,48.2,32.1,48.1,29.6,48.0,27.0,48.0,24.5,48.0,22.0,48.0,19.5,48.0,17.0,48.0,14.5,48.0,12.0,48.0,9.5,48.0,7.0,48.0]]},
"Q":{a:96.0,s:[[47.0,100.0,44.5,99.8,42.0,99.6,39.5,99.1,37.1,98.4,34.7,97.6,32.5,96.5,30.2,95.4,28.1,94.0,26.1,92.6,24.1,91.0,22.3,89.3,20.5,87.5,18.9,85.6,17.4,83.6,16.0,81.5,14.6,79.4,13.5,77.2,12.3,75.0,11.4,72.6,10.4,70.3,9.7,67.9,9.0,65.5,8.4,63.1,7.9,60.6,7.6,58.1,7.2,55.6,7.1,53.1,7.0,50.6,7.1,48.1,7.2,45.6,7.4,43.1,7.7,40.6,8.2,38.2,8.7,35.7,9.3,33.3,10.1,30.9,10.9,28.5,11.8,26.2,12.9,23.9,14.0,21.7,15.3,19.5,16.7,17.4,18.2,15.4,19.7,13.4,21.4,11.6,23.2,9.8,25.1,8.2,27.1,6.6,29.2,5.3,31.3,4.0,33.6,2.9,35.9,2.0,38.3,1.2,40.8,0.7,43.2,0.2,45.7,0.1,48.2,0.1,50.7,0.2,53.2,0.7,55.6,1.2,58.0,2.0,60.4,2.9,62.6,4.0,64.8,5.3,66.9,6.6,68.8,8.2,70.8,9.8,72.5,11.6,74.2,13.4,75.8,15.4,77.3,17.4,78.6,19.5,79.9,21.7,81.1,23.9,82.1,26.2,83.1,28.5,83.9,30.9,84.6,33.3,85.3,35.7,85.8,38.2,86.2,40.6,86.5,43.1,86.8,45.6,86.9,48.1,86.9,50.6,86.8,53.1,86.7,55.6,86.4,58.1,86.1,60.6,85.5,63.1,85.0,65.5,84.3,67.9,83.5,70.3,82.6,72.6,81.6,75.0,80.5,77.2,79.3,79.4,78.0,81.5,76.6,83.6,75.0,85.6,73.4,87.5,71.6,89.3,69.8,91.0,67.9,92.6,65.8,94.0,63.7,95.4,61.5,96.5,59.2,97.6,56.8,98.4,54.4,99.1,52.0,99.6,49.5,99.8,47.0,100.0],[59.0,28.0,60.6,26.2,62.3,24.4,64.0,22.7,65.6,20.9,67.3,19.1,69.0,17.3,70.6,15.6,72.3,13.8,74.0,12.0,75.6,10.2,77.3,8.4,79.0,6.7,80.6,4.9,82.3,3.1,84.0,1.3,85.6,-0.4,87.3,-2.2,89.0,-4.0]]},
"R":{a:68.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,85.0,7.0,82.5,7.0,80.0,7.0,77.5,7.0,75.0,7.0,72.5,7.0,70.0,7.0,67.5,7.0,65.0,7.0,62.5,7.0,60.0,7.0,57.5,7.0,55.0,7.0,52.5,7.0,50.0,7.0,47.5,7.0,45.0,7.0,42.5,7.0,40.0,7.0,37.5,7.0,35.0,7.0,32.5,7.0,30.0,7.0,27.5,7.0,25.0,7.0,22.5,7.0,20.0,7.0,17.5,7.0,15.0,7.0,12.5,7.0,10.0,7.0,7.5,7.0,5.0,7.0,2.5,7.0,0.0],[7.0,100.0,9.5,100.0,12.0,100.0,14.5,100.0,17.0,100.0,19.5,100.0,22.0,100.0,24.5,100.0,27.0,100.0,29.6,100.0,32.1,99.9,34.6,99.8,37.0,99.4,39.5,98.8,41.8,98.0,44.1,96.9,46.3,95.7,48.4,94.3,50.3,92.8,52.1,91.0,53.8,89.1,55.2,87.1,56.4,84.9,57.4,82.6,58.2,80.2,58.7,77.7,58.9,75.3,58.9,72.7,58.7,70.3,58.2,67.8,57.4,65.4,56.4,63.1,55.2,60.9,53.8,58.9,52.1,57.0,50.3,55.2,48.4,53.7,46.3,52.3,44.1,51.1,41.8,50.0,39.5,49.2,37.0,48.6,34.6,48.2,32.1,48.1,29.6,48.0,27.0,48.0,24.5,48.0,22.0,48.0,19.5,48.0,17.0,48.0,14.5,48.0,12.0,48.0,9.5,48.0,7.0,48.0],[29.0,48.0,30.4,45.9,31.8,43.8,33.2,41.7,34.6,39.7,36.0,37.6,37.3,35.5,38.7,33.4,40.1,31.3,41.5,29.2,42.9,27.1,44.3,25.0,45.7,23.0,47.1,20.9,48.5,18.8,49.9,16.7,51.3,14.6,52.7,12.5,54.0,10.4,55.4,8.3,56.8,6.3,58.2,4.2,59.6,2.1,61.0,0.0]]},
"S":{a:72.0,s:[[57.9,89.3,56.3,91.2,54.4,93.0,52.5,94.5,50.4,95.9,48.1,97.0,45.8,98.0,43.4,98.8,41.0,99.4,38.5,99.8,36.0,100.0,33.5,99.9,31.0,99.7,28.5,99.3,26.1,98.7,23.7,97.9,21.4,96.9,19.2,95.6,17.2,94.2,15.2,92.6,13.4,90.9,11.8,89.0,10.4,86.9,9.2,84.7,8.3,82.4,7.6,79.9,7.1,77.5,7.0,75.0,7.1,72.5,7.6,70.0,8.3,67.6,9.2,65.2,10.4,63.0,11.8,61.0,13.5,59.1,15.3,57.3,17.2,55.7,19.3,54.3,21.5,53.1,23.8,52.1,26.2,51.3,28.6,50.7,31.1,50.3,33.6,50.1,36.1,50.0,38.6,49.8,41.1,49.5,43.5,48.9,46.0,48.2,48.3,47.4,50.6,46.3,52.8,45.1,54.9,43.7,56.8,42.1,58.6,40.4,60.2,38.4,61.7,36.4,62.9,34.2,63.8,31.9,64.5,29.4,64.9,27.0,65.0,24.5,64.8,22.0,64.2,19.5,63.5,17.1,62.4,14.8,61.1,12.7,59.6,10.7,57.8,8.9,56.0,7.2,54.0,5.7,51.8,4.3,49.6,3.2,47.3,2.2,44.9,1.4,42.5,0.8,40.0,0.4,37.5,0.1,35.0,0.0,32.5,0.1,30.0,0.4,27.5,0.8,25.1,1.4,22.7,2.2,20.4,3.2,18.2,4.3,16.0,5.7,14.0,7.2,12.1,8.8,10.4,10.7]]},
"T":{a:78.0,s:[[39.0,100.0,39.0,97.5,39.0,95.0,39.0,92.5,39.0,90.0,39.0,87.5,39.0,85.0,39.0,82.5,39.0,80.0,39.0,77.5,39.0,75.0,39.0,72.5,39.0,70.0,39.0,67.5,39.0,65.0,39.0,62.5,39.0,60.0,39.0,57.5,39.0,55.0,39.0,52.5,39.0,50.0,39.0,47.5,39.0,45.0,39.0,42.5,39.0,40.0,39.0,37.5,39.0,35.0,39.0,32.5,39.0,30.0,39.0,27.5,39.0,25.0,39.0,22.5,39.0,20.0,39.0,17.5,39.0,15.0,39.0,12.5,39.0,10.0,39.0,7.5,39.0,5.0,39.0,2.5,39.0,0.0],[7.0,100.0,9.5,100.0,11.9,100.0,14.4,100.0,16.8,100.0,19.3,100.0,21.8,100.0,24.2,100.0,26.7,100.0,29.2,100.0,31.6,100.0,34.1,100.0,36.5,100.0,39.0,100.0,41.5,100.0,43.9,100.0,46.4,100.0,48.8,100.0,51.3,100.0,53.8,100.0,56.2,100.0,58.7,100.0,61.2,100.0,63.6,100.0,66.1,100.0,68.5,100.0,71.0,100.0]]},
"U":{a:74.0,s:[[7.0,100.0,7.0,97.5,7.0,95.0,7.0,92.5,7.0,90.0,7.0,87.5,7.0,84.9,7.0,82.4,7.0,79.9,7.0,77.4,7.0,74.9,7.0,72.4,7.0,69.9,7.0,67.4,7.0,64.9,7.0,62.4,7.0,59.9,7.0,57.3,7.0,54.8,7.0,52.3,7.0,49.8,7.0,47.3,7.0,44.8,7.0,42.3,7.0,39.8,7.0,37.3,7.0,34.8,7.0,32.2,7.1,29.7,7.4,27.2,7.8,24.8,8.4,22.3,9.2,20.0,10.2,17.7,11.4,15.4,12.7,13.3,14.2,11.3,15.8,9.4,17.6,7.6,19.5,6.0,21.6,4.6,23.7,3.3,26.0,2.3,28.4,1.4,30.8,0.7,33.2,0.3,35.7,0.1,38.3,0.1,40.8,0.3,43.2,0.7,45.6,1.4,48.0,2.3,50.3,3.3,52.4,4.6,54.5,6.0,56.4,7.6,58.2,9.4,59.8,11.3,61.3,13.3,62.6,15.4,63.8,17.7,64.8,20.0,65.6,22.3,66.2,24.8,66.6,27.2,66.9,29.7,67.0,32.2,67.0,34.8,67.0,37.3,67.0,39.8,67.0,42.3,67.0,44.8,67.0,47.3,67.0,49.8,67.0,52.3,67.0,54.8,67.0,57.3,67.0,59.9,67.0,62.4,67.0,64.9,67.0,67.4,67.0,69.9,67.0,72.4,67.0,74.9,67.0,77.4,67.0,79.9,67.0,82.4,67.0,84.9,67.0,87.5,67.0,90.0,67.0,92.5,67.0,95.0,67.0,97.5,67.0,100.0]]},
"V":{a:78.0,s:[[7.0,100.0,7.8,97.6,8.5,95.2,9.3,92.9,10.0,90.5,10.8,88.1,11.6,85.7,12.3,83.3,13.1,81.0,13.9,78.6,14.6,76.2,15.4,73.8,16.1,71.4,16.9,69.0,17.7,66.7,18.4,64.3,19.2,61.9,20.0,59.5,20.7,57.1,21.5,54.8,22.2,52.4,23.0,50.0,23.8,47.6,24.5,45.2,25.3,42.9,26.0,40.5,26.8,38.1,27.6,35.7,28.3,33.3,29.1,31.0,29.9,28.6,30.6,26.2,31.4,23.8,32.1,21.4,32.9,19.0,33.7,16.7,34.4,14.3,35.2,11.9,36.0,9.5,36.7,7.1,37.5,4.8,38.2,2.4,39.0,0.0,39.8,2.4,40.5,4.8,41.3,7.1,42.0,9.5,42.8,11.9,43.6,14.3,44.3,16.7,45.1,19.0,45.9,21.4,46.6,23.8,47.4,26.2,48.1,28.6,48.9,31.0,49.7,33.3,50.4,35.7,51.2,38.1,52.0,40.5,52.7,42.9,53.5,45.2,54.2,47.6,55.0,50.0,55.8,52.4,56.5,54.8,57.3,57.1,58.0,59.5,58.8,61.9,59.6,64.3,60.3,66.7,61.1,69.0,61.9,71.4,62.6,73.8,63.4,76.2,64.1,78.6,64.9,81.0,65.7,83.3,66.4,85.7,67.2,88.1,68.0,90.5,68.7,92.9,69.5,95.2,70.2,97.6,71.0,100.0]]},
"W":{a:102.0,s:[[7.0,100.0,7.5,97.6,8.1,95.1,8.6,92.7,9.1,90.2,9.7,87.8,10.2,85.4,10.8,82.9,11.3,80.5,11.8,78.0,12.4,75.6,12.9,73.2,13.4,70.7,14.0,68.3,14.5,65.9,15.0,63.4,15.6,61.0,16.1,58.5,16.7,56.1,17.2,53.7,17.7,51.2,18.3,48.8,18.8,46.3,19.3,43.9,19.9,41.5,20.4,39.0,21.0,36.6,21.5,34.1,22.0,31.7,22.6,29.3,23.1,26.8,23.6,24.4,24.2,22.0,24.7,19.5,25.2,17.1,25.8,14.6,26.3,12.2,26.9,9.8,27.4,7.3,27.9,4.9,28.5,2.4,29.0,0.0,29.6,2.4,30.3,4.8,30.9,7.2,31.6,9.6,32.2,12.1,32.9,14.5,33.5,16.9,34.2,19.3,34.8,21.7,35.5,24.1,36.1,26.5,36.8,28.9,37.4,31.3,38.1,33.8,38.7,36.2,39.4,38.6,40.0,41.0,40.6,43.4,41.3,45.8,41.9,48.2,42.6,50.6,43.2,53.1,43.9,55.5,44.5,57.9,45.2,60.3,45.8,62.7,46.5,65.1,47.1,67.5,47.8,69.9,48.4,72.4,49.1,74.8,49.7,77.2,50.4,79.6,51.0,82.0,51.6,79.6,52.3,77.2,52.9,74.8,53.6,72.4,54.2,69.9,54.9,67.5,55.5,65.1,56.2,62.7,56.8,60.3,57.5,57.9,58.1,55.5,58.8,53.1,59.4,50.6,60.1,48.2,60.7,45.8,61.4,43.4,62.0,41.0,62.6,38.6,63.3,36.2,63.9,33.8,64.6,31.3,65.2,28.9,65.9,26.5,66.5,24.1,67.2,21.7,67.8,19.3,68.5,16.9,69.1,14.5,69.8,12.1,70.4,9.6,71.1,7.2,71.7,4.8,72.4,2.4,73.0,0.0,73.5,2.4,74.1,4.9,74.6,7.3,75.1,9.8,75.7,12.2,76.2,14.6,76.8,17.1,77.3,19.5,77.8,22.0,78.4,24.4,78.9,26.8,79.4,29.3,80.0,31.7,80.5,34.1,81.0,36.6,81.6,39.0,82.1,41.5,82.7,43.9,83.2,46.3,83.7,48.8,84.3,51.2,84.8,53.7,85.3,56.1,85.9,58.5,86.4,61.0,87.0,63.4,87.5,65.9,88.0,68.3,88.6,70.7,89.1,73.2,89.6,75.6,90.2,78.0,90.7,80.5,91.2,82.9,91.8,85.4,92.3,87.8,92.9,90.2,93.4,92.7,93.9,95.1,94.5,97.6,95.0,100.0]]},
"X":{a:70.0,s:[[7.0,100.0,8.2,97.8,9.4,95.7,10.7,93.5,11.9,91.3,13.1,89.1,14.3,87.0,15.5,84.8,16.7,82.6,18.0,80.4,19.2,78.3,20.4,76.1,21.6,73.9,22.8,71.7,24.0,69.6,25.3,67.4,26.5,65.2,27.7,63.0,28.9,60.9,30.1,58.7,31.3,56.5,32.6,54.3,33.8,52.2,35.0,50.0,36.2,47.8,37.4,45.7,38.7,43.5,39.9,41.3,41.1,39.1,42.3,37.0,43.5,34.8,44.7,32.6,46.0,30.4,47.2,28.3,48.4,26.1,49.6,23.9,50.8,21.7,52.0,19.6,53.3,17.4,54.5,15.2,55.7,13.0,56.9,10.9,58.1,8.7,59.3,6.5,60.6,4.3,61.8,2.2,63.0,0.0],[63.0,100.0,61.8,97.8,60.6,95.7,59.3,93.5,58.1,91.3,56.9,89.1,55.7,87.0,54.5,84.8,53.3,82.6,52.0,80.4,50.8,78.3,49.6,76.1,48.4,73.9,47.2,71.7,46.0,69.6,44.7,67.4,43.5,65.2,42.3,63.0,41.1,60.9,39.9,58.7,38.7,56.5,37.4,54.3,36.2,52.2,35.0,50.0,33.8,47.8,32.6,45.7,31.3,43.5,30.1,41.3,28.9,39.1,27.7,37.0,26.5,34.8,25.3,32.6,24.0,30.4,22.8,28.3,21.6,26.1,20.4,23.9,19.2,21.7,18.0,19.6,16.7,17.4,15.5,15.2,14.3,13.0,13.1,10.9,11.9,8.7,10.7,6.5,9.4,4.3,8.2,2.2,7.0,0.0]]},
"Y":{a:74.0,s:[[7.0,100.0,8.3,97.9,9.6,95.8,10.9,93.7,12.2,91.7,13.5,89.6,14.8,87.5,16.1,85.4,17.4,83.3,18.7,81.2,20.0,79.1,21.3,77.0,22.7,75.0,24.0,72.9,25.3,70.8,26.6,68.7,27.9,66.6,29.2,64.5,30.5,62.4,31.8,60.3,33.1,58.3,34.4,56.2,35.7,54.1,37.0,52.0],[67.0,100.0,65.7,97.9,64.3,95.7,63.0,93.6,61.6,91.4,60.3,89.3,59.0,87.1,57.6,85.0,56.3,82.9,55.0,80.7,53.6,78.6,52.3,76.4,50.9,74.3,49.6,72.2,48.3,70.0,46.9,67.9,45.6,65.7,44.2,63.6,42.9,61.4,41.6,59.3,40.2,57.2,38.9,55.0,37.6,52.9,37.0,50.5,37.0,48.0,37.0,45.5,37.0,42.9,37.0,40.4,37.0,37.9,37.0,35.4,37.0,32.8,37.0,30.3,37.0,27.8,37.0,25.3,37.0,22.7,37.0,20.2,37.0,17.7,37.0,15.2,37.0,12.6,37.0,10.1,37.0,7.6,37.0,5.1,37.0,2.5,37.0,0.0]]},
"Z":{a:72.0,s:[[7.0,100.0,9.5,100.0,12.0,100.0,14.5,100.0,17.0,100.0,19.6,100.0,22.1,100.0,24.6,100.0,27.1,100.0,29.6,100.0,32.1,100.0,34.6,100.0,37.1,100.0,39.7,100.0,42.2,100.0,44.7,100.0,47.2,100.0,49.7,100.0,52.2,100.0,54.7,100.0,57.2,100.0,59.8,100.0,62.3,100.0,62.1,98.4,60.9,96.3,59.7,94.1,58.4,91.9,57.2,89.7,56.0,87.5,54.8,85.3,53.5,83.1,52.3,80.9,51.1,78.7,49.9,76.5,48.6,74.3,47.4,72.1,46.2,70.0,44.9,67.8,43.7,65.6,42.5,63.4,41.3,61.2,40.0,59.0,38.8,56.8,37.6,54.6,36.4,52.4,35.1,50.2,33.9,48.0,32.7,45.8,31.4,43.6,30.2,41.5,29.0,39.3,27.8,37.1,26.5,34.9,25.3,32.7,24.1,30.5,22.9,28.3,21.6,26.1,20.4,23.9,19.2,21.7,17.9,19.5,16.7,17.3,15.5,15.2,14.3,13.0,13.0,10.8,11.8,8.6,10.6,6.4,9.3,4.2,8.1,2.0,7.2,0.0,9.7,0.0,12.2,0.0,14.8,0.0,17.3,0.0,19.8,0.0,22.3,0.0,24.8,0.0,27.3,0.0,29.8,0.0,32.3,0.0,34.9,0.0,37.4,0.0,39.9,0.0,42.4,0.0,44.9,0.0,47.4,0.0,49.9,0.0,52.4,0.0,55.0,0.0,57.5,0.0,60.0,0.0,62.5,0.0,65.0,0.0]]}
};

/* ---- 87-trace.js ---- */
/* ===== หัดเขียน (13 ธ.ค. 69 ครูขอ "ใส่ทิศทางการลากที่ถูกต้อง" และ "เพิ่มความน่าสนใจ")
   อังกฤษกับเลข 0–9: ลากตามทิศ (Trace.board) ข้อมูลลำดับและทิศอยู่ใน 87-strokes.js (สร้างจาก strokes/make.py)
     เส้นจางมีเลขบอกลำดับ ลูกศรวิ่งบอกทิศ เล่นให้ดูก่อนหนึ่งรอบ › เส้นสีรุ้งคืบหน้าเมื่อลากถูกทิศเท่านั้น เขียนครบแล้วผ่านเอง
     เด็กไม่ติด: พลาดบ่อยเล่นให้ดูซ้ำ ผ่อนระยะ และสุดท้ายลากอย่างไรก็คืบ
   ภาษาไทยและเลขไทย: ครูสั่งให้เด็กลากเอง ไม่มีลูกศรและไม่กำหนดทิศ (Trace.free ให้แค่ดาวกับประกาย) ===== */
const Trace = (() => {
  const T = {};

  /* เรียงตัวอักษรเป็นคำ (หน่วยเดียวกับข้อมูลเส้น) คืน null ถ้ามีตัวที่ไม่มีข้อมูล เช่น ตัวไทย */
  function compose(w) {
    const out = []; let pen = 0;
    for (const c of w) {
      if (c === ' ') { pen += 30; continue; }
      const gl = KH_STROKES[c]; if (!gl) return null;
      gl.s.forEach(s => { const pts = []; for (let k = 0; k < s.length; k += 2) pts.push([pen + s[k], s[k + 1]]); out.push(pts); });
      pen += gl.a;
    }
    return out.length ? out : null;
  }
  T.has = (w) => !!compose(w);

  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const len = (s) => { let n = 0; for (let i = 1; i < s.length; i++) n += dist(s[i - 1], s[i]); return n; };

  function star(f, x, y, r, fill) { f.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; f[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } f.closePath(); f.fillStyle = fill; f.fill(); }
  /* ดาวที่ยังไม่เก็บ: เหลืองขอบขาวบาง เต้นเบา ๆ */
  const goal = (f, x, y, r) => { star(f, x, y, r + 2.5, '#fff'); star(f, x, y, r, '#ffbe1a'); };
  /* ประกายดาวกระเด็น/ตามนิ้ว */
  function sparkler(f) {
    let list = [];
    return {
      burst(p, n, power) { const t = performance.now(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (0.35 + Math.random()) * power; list.push({ x: p[0], y: p[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * 0.3, g: 0.06, t, life: 500 + Math.random() * 500, hue: Math.random() * 360, r: 3 + Math.random() * 5 }); } },
      trail(p, spread, hue) { if (Math.random() < 0.55) list.push({ x: p[0] + (Math.random() - 0.5) * spread, y: p[1] + (Math.random() - 0.5) * spread, vx: 0, vy: 0.4, g: 0.04, t: performance.now(), life: 420, hue: (hue + Math.random() * 90) % 360, r: 2 + Math.random() * 4 }); },
      clear() { list = []; },
      draw(now) { list = list.filter(q => now - q.t < q.life); list.forEach(q => { const u = Math.max(0, (now - q.t) / q.life); f.globalAlpha = 1 - u * u; q.x += q.vx; q.y += q.vy; q.vy += q.g; star(f, q.x, q.y, q.r * (1 - u * 0.4), `hsl(${q.hue},95%,62%)`); }); f.globalAlpha = 1; },
    };
  }

  /* โหมดลากเอง (ภาษาไทย): ดาวกระจายบนตัวอักษร เก็บลำดับไหน ทิศไหนก็ได้ · หมึกสีรุ้ง · ไม่มีผลต่อการตรวจ
     o: { fx: ผืนบนสุด (ไม่รับนิ้ว), W, H, onStar(ได้, ทั้งหมด) } */
  T.free = function (o) {
    const f = o.fx.getContext('2d'), sp = sparkler(f);
    let stars = [], R = 12, reach = 24, hue = 330;
    const tell = () => o.onStar && o.onStar(stars.filter(q => q.got).length, stars.length);
    function frame(now) {
      if (!o.fx.isConnected) return;
      requestAnimationFrame(frame); f.clearRect(0, 0, o.W, o.H);
      stars.forEach((q, i) => { if (!q.got) goal(f, q.p[0], q.p[1], R * (1 + 0.12 * Math.sin(now / 180 + i * 1.7))); });
      sp.draw(now);
    }
    requestAnimationFrame(frame);
    return {
      /* cand = จุดบนเนื้อตัวอักษร · เลือก n จุดที่ห่างกันที่สุด */
      place(cand, n, width) {
        const pick = [];
        if (cand.length) pick.push(cand.reduce((a, b) => b[1] > a[1] || (b[1] === a[1] && b[0] < a[0]) ? b : a));
        const near = cand.map(c => pick.length ? dist(c, pick[0]) : 0);
        while (pick.length < Math.min(n, cand.length)) { let m = 0; for (let i = 1; i < cand.length; i++) if (near[i] > near[m]) m = i; if (near[m] < width) break; pick.push(cand[m]); cand.forEach((c, i) => { near[i] = Math.min(near[i], dist(c, cand[m])); }); }
        stars = pick.map(p => ({ p, got: false })); R = Math.max(9, Math.min(20, width * 0.42)); reach = width * 0.5 + R; sp.clear(); hue = 330; tell();
      },
      /* หมึกช่วง a ถึง b: คืนสีของช่วงนี้ และเก็บดาวที่เส้นผ่าน */
      ink(a, b) {
        const d = dist(a, b), L2 = d * d; hue = (hue + d * 0.7) % 360; let got = 0;
        stars.forEach(q => { if (q.got) return; const u = L2 ? Math.max(0, Math.min(1, ((q.p[0] - a[0]) * (b[0] - a[0]) + (q.p[1] - a[1]) * (b[1] - a[1])) / L2)) : 0;
          if (dist(q.p, [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]) <= reach) { q.got = true; got++; sp.burst(q.p, 12, 2.4); } });
        if (d) sp.trail(b, reach, hue);
        if (got) { Sfx.play('crystal'); tell(); }
        return `hsl(${hue},92%,62%)`;
      },
      reset() { stars.forEach(q => q.got = false); sp.clear(); hue = 330; tell(); },
      celebrate() { stars.forEach(q => sp.burst(q.p, 9, 3.2)); },
      debug: () => ({ got: stars.filter(q => q.got).length, total: stars.length }),
    };
  };

  /* โหมดลากตามทิศ (อังกฤษ ตัวเลข)
     o: { gc, ic, fx: ผืนสามชั้น, W, H, rider: รูปเพื่อน, live(), onStar(ได้, ทั้งหมด), onStruggle(ครั้ง), onDone() } */
  T.board = function (o) {
    const g = o.gc.getContext('2d'), k = o.ic.getContext('2d'), f = o.fx.getContext('2d'), W = o.W, H = o.H, sp = sparkler(f);
    let S = null, s = 1, gw = 20, si = 0, pi = 0, down = null, done = false, wrong = 0, slack = 1, free = false, moved = 0;
    let demo = null, lastAct = 0, bump = 0, stars = [], hue = 0, t0 = 0;
    const tol = () => Math.max(22, 9 * s) * slack;   // 22px = ครึ่งปุ่มแตะ · มากกว่านี้ตัวเล็กในคำจะข้ามวงได้
    const img = new Image(); if (o.rider) img.src = o.rider;

    function load(w) {
      const units = compose(w); if (!units) return false;
      const latin = /[A-Za-z]/.test(w), all = units.flat(), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), top = Math.max(100, ...ys), bot = Math.min(latin ? -40 : 0, ...ys);
      s = Math.min(W * 0.84 / Math.max(40, x1 - x0), (H - 34) * 0.84 / (top - bot));   // เว้นหัวกระดานไว้ให้ป้ายนับดาว
      const X = (x) => W / 2 + (x - (x0 + x1) / 2) * s, Y = (y) => (H + 34) / 2 + ((top + bot) / 2 - y) * s;
      S = units.map(u => u.map(p => [X(p[0]), Y(p[1])]));
      gw = Math.max(14, Math.min(64, 11.5 * s));
      // เส้นบรรทัด + ตัวอักษรจาง
      g.clearRect(0, 0, W, H); g.strokeStyle = '#cfe0ff'; g.lineWidth = 2;
      (latin ? [[100, 0], [60, 1], [0, 0], [-40, 1]] : [[100, 1], [0, 0]]).forEach(([y, dash]) => { g.setLineDash(dash ? [8, 8] : []); g.beginPath(); g.moveTo(8, Y(y)); g.lineTo(W - 8, Y(y)); g.stroke(); });
      g.setLineDash([]); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#cbd6f2'; g.lineWidth = gw;
      S.forEach(st => path(g, st, 0, st.length - 1));
      reset(); play(0, S.length - 1);
      return true;
    }
    function path(x, st, a, b) { x.beginPath(); x.moveTo(st[a][0], st[a][1]); for (let i = a + 1; i <= b; i++) x.lineTo(st[i][0], st[i][1]); if (a === b) x.lineTo(st[a][0] + 0.1, st[a][1]); x.stroke(); }
    function reset() {
      si = 0; pi = 0; down = null; done = false; wrong = 0; slack = 1; free = false; moved = 0; demo = null; sp.clear(); hue = 330; lastAct = performance.now(); t0 = lastAct;
      k.clearRect(0, 0, W, H); stars = [];
      S.forEach((st, i) => { const n = st.length - 1; (len(st) > gw * 4 ? [Math.round(n * 0.5), n] : [n]).forEach(j => stars.push({ i, j, got: false })); });
      o.onStar && o.onStar(0, stars.length);
    }

    /* ระบายสีรุ้งช่วง a ถึง b ของเส้นที่ i */
    function paint(i, a, b) {
      const st = S[i]; k.lineCap = 'round'; k.lineWidth = gw * 0.74;
      for (let j = a; j < Math.max(b, a + 1); j++) { const q = st[Math.min(j + 1, st.length - 1)]; hue = (hue + dist(st[j], q) * 0.7) % 360; k.strokeStyle = `hsl(${hue},92%,62%)`; k.beginPath(); k.moveTo(st[j][0], st[j][1]); k.lineTo(q[0] + (q === st[j] ? 0.1 : 0), q[1]); k.stroke(); }
    }
    function collect() {
      stars.forEach(st => { if (!st.got && st.i === si && st.j <= pi + 1) { st.got = true; sp.burst(S[si][st.j], 12, 2.4); Sfx.play('crystal'); o.onStar && o.onStar(stars.filter(x => x.got).length, stars.length); } });
    }
    function advance(to) { if (to <= pi) return; paint(si, pi, to); pi = to; collect(); if (pi >= S[si].length - 2) finishStroke(); }
    function finishStroke() {
      const st = S[si]; paint(si, pi, st.length - 1); pi = st.length - 1; collect(); sp.burst(st[pi], 8, 1.8);
      si++; pi = 0; down = null; wrong = 0; moved = 0; lastAct = performance.now();
      if (si >= S.length) {
        si = S.length - 1; pi = S[si].length - 1; done = true;
        S.forEach(u => [0, u.length >> 1, u.length - 1].forEach(j => sp.burst(u[j], 7, 3.2)));
        Sfx.play('heal'); o.onDone && o.onDone();
      }
    }
    /* นิ้วอยู่ที่ p: คืบไปตามเส้นได้เท่าที่อยู่ใกล้ (มองล่วงหน้าสั้น ๆ จึงข้ามหรือย้อนทิศไม่ได้) */
    function feed(p, travelled, dx, dy) {
      if (done || !down) return;
      const st = S[si];
      if (free) { moved += travelled; const step = Math.max(6, len(st) / (st.length - 1)); const n = Math.floor(moved / step); if (n) { moved -= n * step; advance(Math.min(st.length - 1, pi + n)); } return; }
      const t = tol(), look = Math.max(3, Math.ceil(t / Math.max(1, 2.5 * s))); let best = -1, bd = 1e9;
      // จุดที่เลือกต้องอยู่ใกล้ และเส้นตรงนั้นต้องไปทางเดียวกับนิ้ว: ลากย้อนทิศไม่คืบ
      const ahead = (j) => { const a = st[Math.max(0, j - 1)], b = st[Math.min(st.length - 1, j + 1)], cx = b[0] - a[0], cy = b[1] - a[1]; return dx * cx + dy * cy >= -0.2 * Math.hypot(dx, dy) * Math.hypot(cx, cy); };
      for (let j = pi; j <= Math.min(st.length - 1, pi + look); j++) { const d = dist(p, st[j]); if (d <= t && d < bd - 1 && (dx || dy) && ahead(j)) { best = j; bd = d; } }
      if (best > pi) advance(best);
    }

    const at = (e) => { const r = o.fx.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    const onDown = (e) => {
      if (!S || done || !o.live()) return;
      e.preventDefault(); try { o.fx.setPointerCapture(e.pointerId); } catch (x) { }
      demo = null; lastAct = performance.now(); Coach.clear();
      const p = at(e), st = S[si];
      if (free || dist(p, st[pi]) <= tol() * 1.25) {
        down = p; if (len(st) <= tol()) finishStroke();   // จุดสั้น ๆ (หัว i j) แตะก็พอ เส้นอื่นต้องลากจึงรู้ทิศ
      } else {
        // แตะผิดจุด (เช่น เริ่มจากปลายเส้น): จุดเริ่มเด้ง · พลาดบ่อยเล่นให้ดูและผ่อนระยะ
        bump = performance.now(); wrong++;
        if (wrong % 3 === 0) { slack = Math.min(1.7, slack + 0.25); play(si, si); o.onStruggle && o.onStruggle(wrong); }
        if (wrong >= 9) free = true;
        down = null;   // ต้องแตะเริ่มที่จุดเริ่ม ลากย้อนมาถึงจุดเริ่มไม่นับ
      }
    };
    const onMove = (e) => {
      if (!down || done) return; e.preventDefault();
      const p = at(e), d = dist(down, p), n = Math.max(1, Math.ceil(d / Math.max(4, tol() / 3))), a = down;
      for (let i = 1; i <= n && down; i++) { const q = [a[0] + (p[0] - a[0]) * i / n, a[1] + (p[1] - a[1]) * i / n]; down = q; feed(q, d / n, p[0] - a[0], p[1] - a[1]); }
      if (down) down = p;
      lastAct = performance.now();
      if (!done && down) sp.trail(p, gw, hue);
    };
    const onUp = () => { down = null; };
    o.fx.addEventListener('pointerdown', onDown); o.fx.addEventListener('pointermove', onMove); o.fx.addEventListener('pointerup', onUp); o.fx.addEventListener('pointercancel', onUp);

    /* เล่นให้ดูว่าลากจากไหนไปไหน (เส้น a ถึง b) */
    function play(a, b) {
      const parts = []; let at0 = 0;
      for (let i = a; i <= b; i++) { const L = len(S[i]), ms = Math.max(450, Math.min(2400, L / s * 6.5)); parts.push({ i, L, t: at0, ms }); at0 += ms + 250; }
      demo = { parts, t: performance.now() + 250, end: at0 + 200 }; lastAct = performance.now();
    }
    const along = (st, u) => { const n = (st.length - 1) * Math.max(0, Math.min(1, u)), i = Math.floor(n), q = st[Math.min(i + 1, st.length - 1)], r = n - i; return { i, p: [st[i][0] + (q[0] - st[i][0]) * r, st[i][1] + (q[1] - st[i][1]) * r] }; };

    function badge(p, n, r, color) { f.beginPath(); f.arc(p[0], p[1], r, 0, 7); f.fillStyle = color; f.fill(); f.fillStyle = '#fff'; f.font = `800 ${Math.round(r * 1.25)}px sans-serif`; f.textAlign = 'center'; f.textBaseline = 'middle'; f.fillText(String(n), p[0], p[1] + 1); }
    function glow(p, r, rgb) { const q = f.createRadialGradient(p[0], p[1], r * 0.3, p[0], p[1], r); q.addColorStop(0, `rgba(${rgb},.75)`); q.addColorStop(1, `rgba(${rgb},0)`); f.fillStyle = q; f.beginPath(); f.arc(p[0], p[1], r, 0, 7); f.fill(); }
    /* เพื่อนนำทาง (รูปเพื่อนที่เจนไว้ ตัดเป็นวงกลม) ยังโหลดไม่เสร็จใช้จุดกลม */
    function rider(p, r, alpha) {
      f.save(); f.globalAlpha = alpha; f.shadowColor = 'rgba(31,42,68,.35)'; f.shadowBlur = 10; f.shadowOffsetY = 4;
      f.beginPath(); f.arc(p[0], p[1], r, 0, 7); f.fillStyle = '#ffb020'; f.fill(); f.shadowColor = 'transparent';
      if (img.complete && img.naturalWidth) { f.clip(); f.drawImage(img, p[0] - r, p[1] - r, r * 2, r * 2); }
      f.restore();
    }
    /* หัวลูกศรวิ่งตามเส้น แสดงเฉพาะช่วงข้างหน้าใกล้ ๆ เส้นที่ย้อนทับกันจึงไม่สับสน */
    function arrows(st, from, now) {
      const gap = Math.max(30, gw * 1.7), far = Math.max(gap * 5, 95 * s), a = gw * 0.26; let d = 0, next = (now / 22) % gap;
      f.strokeStyle = '#3f57b0'; f.lineWidth = Math.max(3, gw * 0.14); f.lineCap = 'round'; f.lineJoin = 'round';
      for (let i = from + 1; i < st.length && d < far; i++) {
        const p = st[i - 1], q = st[i], L = dist(p, q);
        while (next <= d + L && L > 0) {
          const u = (next - d) / L, x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u, an = Math.atan2(q[1] - p[1], q[0] - p[0]);
          f.beginPath(); f.moveTo(x - a * Math.cos(an - 0.75), y - a * Math.sin(an - 0.75)); f.lineTo(x, y); f.lineTo(x - a * Math.cos(an + 0.75), y - a * Math.sin(an + 0.75)); f.stroke();
          next += gap;
        }
        d += L;
      }
    }
    function frame(now) {
      if (!o.fx.isConnected) return;
      requestAnimationFrame(frame);
      f.clearRect(0, 0, W, H); if (!S) return;
      const R = Math.max(17, Math.min(34, gw * 0.62)), dot = Math.max(12, Math.min(24, gw * 0.46));
      let demoAt = null;
      if (demo) {
        const t = now - demo.t;
        if (t > demo.end) demo = null;
        else demo.parts.forEach(q => {
          if (t < q.t) return; const u = Math.min(1, (t - q.t) / q.ms), a = along(S[q.i], u);
          f.save(); f.lineCap = 'round'; f.lineJoin = 'round'; f.lineWidth = gw * 0.5; f.strokeStyle = 'rgba(255,176,32,.7)'; path(f, S[q.i], 0, a.i); f.beginPath(); f.moveTo(S[q.i][a.i][0], S[q.i][a.i][1]); f.lineTo(a.p[0], a.p[1]); f.stroke(); f.restore();
          if (t < q.t + q.ms + 250) demoAt = a.p;
        });
      }
      if (!done) {
        arrows(S[si], pi, now);
        stars.forEach(q => { if (!q.got) { const p = S[q.i][q.j], r = Math.max(9, Math.min(20, gw * 0.4)) * (q.i === si ? 1 + 0.12 * Math.sin(now / 180 + q.j) : 0.85); goal(f, p[0], p[1], r); } });
        for (let i = si + 1; i < S.length; i++) badge(S[i][0], i + 1, dot * 0.85, '#8f9dc6');
        const cur = S[si][pi];
        if (demoAt) rider(demoAt, R, 1);
        else {
          const wob = now - bump < 500 ? Math.sin((now - bump) / 40) * 8 * (1 - (now - bump) / 500) : 0, p = [cur[0] + wob, cur[1]];
          if (!down) glow(p, R * (2 + 0.35 * Math.sin(now / 200)), '46,204,113');
          rider(p, R, 1);
          if (pi === 0) badge([p[0] - R * 0.85, p[1] - R * 0.85], si + 1, dot, '#1f9d55');
          if (!down && now - lastAct > 9000) play(si, si);
        }
        if (!free && now - t0 > 90000) free = true;   // ติดนานมาก: ลากอย่างไรก็คืบ
      }
      sp.draw(now);
    }
    requestAnimationFrame(frame);

    return {
      load,
      reset: () => { if (!S) return; reset(); play(0, S.length - 1); },
      show: () => { if (S && !done) play(si, S.length - 1); },
      /* ให้ตัวทดสอบลากด้วยเมาส์จริง: จุดที่เหลือของเส้นปัจจุบัน (พิกัดจอ) */
      debug: () => { if (!S) return null; const r = o.fx.getBoundingClientRect(); return { stroke: si, n: S.length, done, at: pi, free, slack, stars: stars.filter(x => x.got).length, total: stars.length, demo: !!demo, pts: S[si].slice(pi).map(p => [r.left + p[0] * r.width / W, r.top + p[1] * r.height / H]) }; },
    };
  };
  return T;
})();

/* ---- 88-coach.js ---- */
/* ===== ไกด์พาไปเรียน (10 ธ.ค. 69 รอบ 2 ครูสั่ง: ดาวหมดให้แนะนำไปเรียน บอกว่าต้องแตะตรงไหน เข้าใจง่าย) =====
   Coach.broke({ have, need, onGo }) การ์ดเพื่อนบอก "ดาวยังไม่พอ" + ปุ่มใหญ่ "ไปเรียนเก็บดาว"
   กดแล้วเริ่มทัวร์: หน้าบ้าน › เกาะ › เรื่อง › ก้อนหินบท › ปุ่มเรียนรู้ ทุกขั้นมีมือชี้ + วงแสง + เสียงบอก
   Coach.at(step, el) เรียกจากแต่ละหน้า ถ้าทัวร์อยู่ขั้นนั้นจะชี้ให้ · Coach.done() ตอนเริ่มเรียนจริง */
const Coach = (() => {
  const C = {}, R = 'read/';
  let tour = null, hand = null, raf = 0, target = null;
  const ORDER = ['home', 'topics', 'map', 'mode'];
  const VOICE = { home: 'p_tour_island', topics: 'p_tour_topic', map: 'p_tour_stone', mode: 'p_tour_mode' };
  const HAND = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 30V12a5 5 0 0 1 10 0v15l3-.6a5 5 0 0 1 5.6 3.2l.4-.1a5 5 0 0 1 6 3.5 5 5 0 0 1 5.5 4.8V45c0 9-6 15-15 15h-4c-5 0-8.5-2.3-11-6l-8-12a4.6 4.6 0 0 1 7.5-5.3z" fill="#fff" stroke="#1f2a44" stroke-width="3.4" stroke-linejoin="round"/><path d="M34 27v9M42.6 30v7M49.6 33.5v5" stroke="#1f2a44" stroke-width="3" stroke-linecap="round"/></svg>';
  function clear() { cancelAnimationFrame(raf); raf = 0; target = null; if (hand) { hand.remove(); hand = null; } document.querySelectorAll('.kc-ring').forEach(x => x.remove()); }
  /* มือชี้ + วงแสงรอบปุ่ม ตามตำแหน่งปุ่มทุกเฟรม (จอหมุน/ปุ่มขยับก็ยังชี้ถูก) */
  function point(el) {
    clear(); if (!el) return; target = el;
    hand = document.createElement('div'); hand.className = 'kc-hand'; hand.innerHTML = HAND + '<i class="kc-ring"></i>'; document.body.appendChild(hand);
    const follow = () => {
      if (!target || !document.body.contains(target)) return clear();
      const r = target.getBoundingClientRect(); hand.style.setProperty('--x', (r.left + r.width / 2) + 'px'); hand.style.setProperty('--y', (r.top + r.height / 2) + 'px');
      hand.style.setProperty('--w', r.width + 'px'); hand.style.setProperty('--h', r.height + 'px'); raf = requestAnimationFrame(follow);
    };
    follow();
    // แตะปุ่มที่ชี้แล้วมือหายทันที (ขั้นต่อไปจะชี้ใหม่เอง)
    target.addEventListener('click', clear, { once: true, capture: true });
  }
  C.point = point; C.clear = clear;   // ใช้ในลานเล่น: ชี้ปุ่มขั้นปัจจุบัน
  C.on = () => !!tour;
  C.start = () => { tour = 'home'; };
  C.done = () => { if (!tour) return false; tour = null; clear(); return true; };
  C.stop = () => { tour = null; clear(); };
  /* หน้าแต่ละหน้าเรียก: ถ้าทัวร์อยู่ขั้นนี้ ชี้ปุ่มแล้วเลื่อนไปขั้นถัดไป */
  C.at = (step, el) => {
    if (tour !== step) return false;
    if (!el) return false;
    point(el); Voice.say('thai', [R + VOICE[step]]);
    tour = ORDER[ORDER.indexOf(step) + 1] || null; if (!tour) tour = 'end';
    return true;
  };
  C.ended = () => tour === 'end';
  /* ดาวไม่พอ: การ์ดเพื่อนบอก + ปุ่มไปเรียน */
  C.broke = function (o) {
    document.querySelectorAll('.kc-broke').forEach(x => x.remove());
    const sv = KApp.save(), mon = sv.yardMon || (sv.friends || [])[0] || 'slime', I = KUI.IC;
    const el = document.createElement('div'); el.className = 'kc-broke'; el.setAttribute('role', 'dialog');
    el.innerHTML = `<div class="kc-card"><img class="kc-mon" src="assets/portraits/mon_${mon}.webp" alt="">
        <div class="kc-say"><b>ดาวยังไม่พอนะ</b><div class="kc-cnt"><span>มี</span><em>${I.star}${o.have}</em><span>ต้องใช้</span><em class="need">${I.star}${o.need}</em></div>
        <p>ไปเรียนเก็บดาวกัน ตอบถูกได้ดาวเยอะเลย</p></div>
        <div class="kc-bt"><button class="kb big kc-go">${I.book || I.star}<span>ไปเรียนเก็บดาว</span></button><button class="kb kc-no">ไว้ทีหลัง</button></div></div>`;
    document.body.appendChild(el);
    Voice.stop(); Voice.say('thai', [R + 'p_broke']);
    el.querySelector('.kc-no').onclick = () => { Sfx.play('click'); Voice.stop(); el.remove(); o.onClose && o.onClose(); };
    el.querySelector('.kc-go').onclick = () => { Sfx.play('click'); Voice.stop(); el.remove(); C.start(); o.onGo && o.onGo(); };
    return el;
  };
  return C;
})();

/* ---- 89-ework.js ---- */
/* ===== 10 ธ.ค. 69 รอบ 2 แผงงานอังกฤษ: สะกดคำ (ลากตัวอักษร) · เขียนคำ (ใช้นิ้วเขียนตามเส้นจาง) · แต่งประโยค (ลากคำเรียง)
   เล่นบนฉาก 3D ของเกาะ (ตัวละครยืนข้างแผง) · ทุกอย่างทำได้ทั้งลากและแตะ · ผิดไม่บอกคำตอบ แค่ให้ลองใหม่
   คืนผลแบบเดียวกับ Kid.play: { stars, rate, learned, set } */
const Ework = (() => {
  const E = {};
  const ui = () => document.getElementById('ui') || document.body;
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const rv = (k) => 'read/' + k;
  const ABC = 'abcdefghijklmnopqrstuvwxyz';
  let alive = 0, cur = null;

  /* ลากด้วยนิ้ว/เมาส์: เริ่มลากเมื่อขยับเกิน 8px · ปล่อยแล้วหาช่องใต้นิ้ว · แตะเฉย ๆ = tap */
  function drag(el, o) {
    el.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || el.classList.contains('used')) return;
      const x0 = e.clientX, y0 = e.clientY, r = el.getBoundingClientRect(); let g = null;
      const mv = (ev) => {
        if (!g) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; g = el.cloneNode(true); g.classList.add('ew-ghost'); const z = +((el.closest('.ew-card') || {}).dataset || {}).z || 1; g.style.scale = z; g.style.width = r.width / z + 'px'; g.style.height = r.height / z + 'px'; document.body.appendChild(g); el.classList.add('lift'); }
        ev.preventDefault(); g.style.left = (ev.clientX - r.width / 2) + 'px'; g.style.top = (ev.clientY - r.height / 2) + 'px';
        document.querySelectorAll('.ew-slot.hov').forEach(s => s.classList.remove('hov')); const s = under(ev); if (s) s.classList.add('hov');
      };
      const up = (ev) => { end(); document.querySelectorAll('.ew-slot.hov').forEach(s => s.classList.remove('hov')); el.classList.remove('lift');
        if (g) { g.remove(); o.drop(el, under(ev)); } else o.tap(el); };
      const end = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
      addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  }
  const under = (ev) => { const els = document.elementsFromPoint(ev.clientX, ev.clientY); return els.find(x => x.classList && x.classList.contains('ew-slot') && !x.classList.contains('full')) || null; };
  const shake = (el) => { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); };

  E.run = async function (o) {
    if (cur) E.stop();   // กระดานหัดเขียนต่อท้ายบทสะกดคำ/ระบายสี/จัดของ: เก็บแผงเดิมก่อน ไม่งั้นซ้อนกันสองแผง
    const L = o.lesson, my = ++alive, say = o.say; let miss = 0, done = null;
    const fin = new Promise(r => { done = r; });
    const p = document.createElement('div'); p.className = 'kh-hud ew-p ew-' + L.ew; ui().appendChild(p); cur = p;
    const title = { spell: 'สะกดคำ', write: L.title || 'เขียนคำ', sent: 'แต่งประโยค', paint: 'ระบายสี', sort: 'จัดของตามสี' }[L.ew];
    p.innerHTML = `<button class="kb ic kh-back" aria-label="กลับ">${KUI.IC.back}</button><button class="kb ic kh-ear" aria-label="ฟังอีกครั้ง">${KUI.IC.ear}</button>
      <div class="ew-top"><b>${title}</b><span class="ew-dots${L.items.length > 6 ? ' many' : ''}">${L.items.map(() => '<i></i>').join('')}<em></em></span></div><div class="ew-box"><div class="ew-card"></div></div>`;
    const card = p.querySelector('.ew-card'), box = p.querySelector('.ew-box'), dots = [...p.querySelectorAll('.ew-dots i')];
    let replay = () => {};
    p.querySelector('.kh-back').onclick = () => { Sfx.play('click'); E.stop(); done(null); o.onBack && o.onBack(); };
    p.querySelector('.kh-ear').onclick = () => { Sfx.play('click'); replay(); };
    const live = () => alive === my && p.isConnected;
    // 10 ธ.ค. 69 ครูแจ้ง "UI เล็กไป ด่านควรเต็มจอ": แผงงานเต็มจอ (ไม่เว้นฉาก 3D) + ขยายของในแผงให้เต็มพื้นที่ (เขียนคำใช้เต็มพื้นที่เองอยู่แล้ว)
    const fit = () => { if (!p.isConnected) return; requestAnimationFrame(fit);
      if (L.ew === 'write') { if (card.style.scale) { card.style.scale = ''; card.dataset.z = 1; } return; }
      const w = card.offsetWidth, h = card.offsetHeight, bw = box.clientWidth - 16, bh = box.clientHeight - 16; if (!w || !h) return;
      const z = Math.max(0.6, Math.min(2.4, bw / w, bh / h)).toFixed(3); if (card.dataset.z !== z) { card.dataset.z = z; card.style.scale = z; } };
    requestAnimationFrame(fit);
    // 11 ธ.ค. 69 ตรวจเจอ: เดิมรอเสียงแนะนำจบก่อนค่อยวาดงาน กระดานว่างหลายวินาที › งานขึ้นจอพร้อมเสียงแนะนำ เสียงของข้อแรกรอต่อท้าย (ไม่ตัดกัน)
    let spoke = 0, intro = say(L.intro);
    const talk = (seq) => { spoke++; return say(seq); };
    const sayItem = (seq) => { const w = intro; if (!w) return talk(seq); intro = null; const at = spoke; return w.then(() => live() && spoke === at && talk(seq)); };
    for (let i = 0; i < L.items.length; i++) {
      dots.forEach((d, j) => { d.classList.toggle('on', j === i); d.classList.toggle('done', j < i); });
      p.querySelector('.ew-dots em').textContent = `ข้อ ${i + 1} จาก ${L.items.length}`;
      const it = L.items[i], m0 = miss;
      const r = await ({ spell, write, sent, paint, sort })[L.ew](it, card, { say: sayItem, live, setReplay: (f) => { replay = f; }, oops: () => { miss++; } });
      if (!live() || r === null) return fin;
      Sfx.play('right'); card.classList.add('win'); intro = null; await talk((it.au ? [].concat(it.au, 300) : []).concat([miss === m0 ? rv('e2_good') : KH_DATA.abc.say.praise[i % KH_DATA.abc.say.praise.length]])); card.classList.remove('win');
      if (!live()) return fin;
    }
    dots.forEach(d => d.classList.add('done'));
    if (p.querySelector('.ew-case')) { p.querySelector('.ew-case').remove(); p.querySelector('.ew-top').classList.remove('cased'); }
    const rate = miss === 0 ? 3 : miss <= 3 ? 2 : 1;
    Sfx.play('win'); p.querySelector('.ew-card').innerHTML = `<div class="ew-fin">${L.items.map(x => `<span>${x.img ? `<img src="assets/pic/eng/${x.img}.webp" alt="">` : ''}<b>${esc(x.t)}</b></span>`).join('')}</div>`;
    await wait(900);
    done({ stars: rate, rate, wrong: miss, n: L.items.length, learned: L.teach.map(t => t.face), set: L.ew === 'write' && L.set || 'eng' });   // หัดเขียนของไทย/คณิต รูปบนการ์ดสรุปอยู่ในชุดของวิชานั้น
    return fin;
  };
  E.stop = () => { alive++; Voice.stop(); Coach.clear(); document.querySelectorAll('.ew-ghost').forEach(g => g.remove()); if (cur) { cur.remove(); cur = null; } };

  /* 13 ธ.ค. 69 ครูขอ: เขียนภาษาอังกฤษเลือกได้ว่าจะเขียนพิมพ์ใหญ่หรือพิมพ์เล็ก · จำที่เลือกไว้ในเครื่อง
     ยังไม่เลือก (หรือกดปุ่มที่เลือกอยู่ซ้ำ) = เขียนแบบที่เรียนมา เช่น cat, Good, Aa */
  const CASE_KEY = 'kinder_hero_case';
  let caseNow = null;
  const getCase = () => { if (caseNow === null) { try { caseNow = localStorage.getItem(CASE_KEY) || ''; } catch (e) { caseNow = ''; } } return caseNow; };
  const setCase = (v) => { caseNow = v; try { localStorage.setItem(CASE_KEY, v); } catch (e) { } };
  function cased(w) {
    const v = getCase(); if (!v) return w;
    const one = w.length === 2 && w[0] !== w[1] && w[0].toLowerCase() === w[1].toLowerCase() ? w[0] : w;   // บทตัวอักษร "Aa" = ตัวเดียว สองแบบ
    return v === 'upper' ? one.toUpperCase() : one.toLowerCase();
  }
  function caseBar(card, w, onPick) {
    const top = card.closest('.ew-p').querySelector('.ew-top'); const old = top.querySelector('.ew-case'); if (old) old.remove();
    top.classList.toggle('cased', !!w); if (!w) return;
    const el = document.createElement('span'); el.className = 'ew-case'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'เลือกตัวพิมพ์');
    el.innerHTML = `<button class="ew-cs" data-c="upper"><b>ABC</b><span>พิมพ์ใหญ่</span></button><button class="ew-cs" data-c="lower"><b>abc</b><span>พิมพ์เล็ก</span></button>`;
    top.appendChild(el);
    const mark = () => { const t = cased(w), on = t === t.toUpperCase() ? 'upper' : t === t.toLowerCase() ? 'lower' : ''; el.querySelectorAll('.ew-cs').forEach(b => { b.classList.toggle('on', b.dataset.c === on); b.setAttribute('aria-pressed', b.dataset.c === on); }); };
    el.querySelectorAll('.ew-cs').forEach(b => b.onclick = () => { Sfx.play('click'); setCase(getCase() === b.dataset.c ? '' : b.dataset.c); mark(); onPick(); });
    mark();
  }

  /* ---------- สะกดคำ: ภาพ + เสียง › ลากตัวอักษรลงช่องตามลำดับ (มีตัวหลอก 2 ตัว) ---------- */
  async function spell(it, card, c) {
    const w = it.t.toLowerCase(), letters = w.split('');
    const extra = shuffle(ABC.split('').filter(x => w.indexOf(x) < 0)).slice(0, letters.length > 4 ? 2 : 1);
    card.innerHTML = `<div class="ew-row"><img class="ew-pic" src="assets/pic/eng/${it.img}.webp" alt=""><div class="ew-slots">${letters.map((x, i) => `<span class="ew-slot lt" data-i="${i}"></span>`).join('')}</div></div>
      <div class="ew-tray">${shuffle(letters.concat(extra)).map(x => `<button class="kb ew-tile lt" data-v="${x}">${x}</button>`).join('')}</div>`;
    const slots = [...card.querySelectorAll('.ew-slot')];
    c.setReplay(() => c.say([it.au])); c.say([it.au]);
    return new Promise(res => {
      const next = () => slots.find(s => !s.classList.contains('full'));
      const place = (tile, slot) => {
        if (!c.live()) return;
        slot = slot || next(); if (!slot) return;
        // ต้องเรียงจากซ้ายไปขวา: ช่องถัดไปที่ว่างเท่านั้น และตัวอักษรต้องตรง
        if (slot !== next() || letters[+slot.dataset.i] !== tile.dataset.v) { c.oops(); shake(tile); Sfx.play('wrong'); if (slot !== next()) shake(next()); return; }
        slot.textContent = tile.dataset.v; slot.classList.add('full'); tile.classList.add('used'); Sfx.play('click');
        if (!next()) res(true);
      };
      card.querySelectorAll('.ew-tile').forEach(t => drag(t, { drop: (el, s) => s ? place(el, s) : null, tap: (el) => place(el, null) }));
    });
  }

  /* ---------- เขียนคำ: ตัวอักษรจางบนผืนเขียน › ใช้นิ้วเขียนทับ ตรวจว่าทับเส้นพอ และไม่ขีดมั่วนอกเส้น ---------- */
  async function write(it, card, c) {
    const w = it.keep ? it.t : it.t.toLowerCase();
    return Trace.has(w) ? guided(it, card, c, w) : freehand(it, card, c, w);   // อังกฤษ ตัวเลข ลากตามทิศ · ภาษาไทยและเลขไทยครูสั่งให้ลากเอง (ไม่มีข้อมูลทิศ)
  }
  const sideFace = (it) => it.face ? `<span class="kf ew-face">${Kid.faceHTML(it.face, it.set)}</span>` : `<img class="ew-pic sm" src="assets/pic/eng/${it.img}.webp" alt="">`;
  /* ขนาดผืนเขียนตามพื้นที่จริง */
  function sizePad(pad, list) {
    const R = pad.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(R.width), H = Math.round(R.height);
    list.forEach(cv => { cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.getContext('2d').scale(dpr, dpr); });
    return { W, H };
  }

  /* 13 ธ.ค. 69 ครูขอ: ลากตามทิศที่ถูกต้อง + ให้น่าสนใจขึ้น (ดู 87-trace.js) · เขียนครบแล้วผ่านเอง ไม่ต้องกดปุ่ม */
  async function guided(it, card, c, w) {
    const latin = /[A-Za-z]/.test(w);
    card.innerHTML = `<div class="ew-wr"><div class="ew-pad trace"><canvas class="ew-guide"></canvas><canvas class="ew-ink"></canvas><canvas class="ew-fx"></canvas><span class="ew-stars">${KUI.IC.star}<b></b></span></div>
      <div class="ew-side">${sideFace(it)}<button class="kb ew-btn show">ดูวิธีเขียน</button><button class="kb ew-btn clr">ลบเขียนใหม่</button></div></div>`;
    const pad = card.querySelector('.ew-pad'), gc = card.querySelector('.ew-guide'), ic = card.querySelector('.ew-ink'), fx = card.querySelector('.ew-fx'), num = card.querySelector('.ew-stars b');
    const { W, H } = sizePad(pad, [gc, ic, fx]);
    const sv = KApp.save(), mon = sv.yardMon || (sv.friends || [])[0] || 'slime';
    c.setReplay(() => c.say([].concat(it.au || []))); c.say([].concat(it.au || []));
    return new Promise(res => {
      const b = Trace.board({ gc, ic, fx, W, H, rider: `assets/portraits/mon_${mon}.webp`, live: c.live,
        onStar: (n, t) => { num.textContent = `ดาว ${n} จาก ${t}`; },
        onStruggle: (n) => { if (n === 3) c.oops(); Sfx.play('wrong'); c.say([rv('e2_write_more')]); },
        onDone: () => { pad.classList.add('yay'); setTimeout(() => res(true), 700); } });
      E.trace = b;
      const set = (t) => { gc.dataset.w = t; b.load(t); };
      set(latin ? cased(w) : w);
      card.querySelector('.show').onclick = () => { if (!c.live()) return; Sfx.play('click'); b.show(); };
      card.querySelector('.clr').onclick = () => { if (!c.live()) return; Sfx.play('click'); b.reset(); };
      caseBar(card, latin ? w : null, () => { if (c.live()) set(cased(w)); });
    });
  }

  async function freehand(it, card, c, w) {
    const th = /[\u0E00-\u0E7F]/.test(w);
    // 10 ธ.ค. 69 ครูแจ้ง "เขียนยากมาก ตัวเล็ก": กระดานเขียนเต็มความสูงจอ ปุ่มกับภาพย้ายไปแถบขวา รอยจางเข้มและหนาขึ้น
    card.innerHTML = `<div class="ew-wr"><div class="ew-pad"><canvas class="ew-guide"></canvas><canvas class="ew-ink"></canvas><canvas class="ew-fx pass"></canvas><span class="ew-stars">${KUI.IC.star}<b></b></span></div>
      <div class="ew-side">${sideFace(it)}<button class="kb ew-btn ok">เขียนเสร็จแล้ว</button><button class="kb ew-btn clr">ลบเขียนใหม่</button></div></div>`;
    const pad = card.querySelector('.ew-pad'), gc = card.querySelector('.ew-guide'), ic = card.querySelector('.ew-ink'), fx = card.querySelector('.ew-fx'), num = card.querySelector('.ew-stars b');
    const { W, H } = sizePad(pad, [gc, ic, fx]);
    const fun = Trace.free({ fx, W, H, onStar: (n, t) => { num.textContent = `ดาว ${n} จาก ${t}`; } }); E.free = fun;   // ดาวกับประกายเท่านั้น ไม่กำหนดทิศ
    const g = gc.getContext('2d'), k = ic.getContext('2d');
    const FAM = th ? "'KH Sarabun','Sarabun',sans-serif" : "'Comic Sans MS','Chalkboard SE','Segoe Print',sans-serif";
    if (th && document.fonts) { try { await document.fonts.load(`700 60px 'KH Sarabun'`, w); } catch (e) { } if (!c.live()) return null; }
    const S = 4, mw = Math.ceil(W / S), mh = Math.ceil(H / S); let core, wide, lw;
    k.lineCap = 'round'; k.lineJoin = 'round';
    const guide = (w) => {
    gc.dataset.w = w; g.clearRect(0, 0, W, H);
    let fs = H * 0.6; g.font = `700 ${fs}px ${FAM}`; const tw = g.measureText(w).width; if (tw > W * 0.92) fs *= W * 0.92 / tw;
    // 12 ธ.ค. 69 ตัวไทยและตัวเลขในฟอนต์หัวกลมเตี้ยกว่าขนาดฟอนต์มาก › วัดความสูงจริงของตัวอักษรแล้วขยายให้ใหญ่เต็มกระดาน
    const big = th || /^[0-9]+$/.test(w); let base = H * 0.7, ch = 0;
    if (big) { g.font = `700 100px ${FAM}`; const m = g.measureText(w), ref = g.measureText(th ? 'ก' : '1').actualBoundingBoxAscent, asc = Math.max(ref, m.actualBoundingBoxAscent), dsc = Math.max(0, m.actualBoundingBoxDescent);
      fs = 100 * Math.min(H * 0.56 / ref, H * 0.84 / (asc + dsc), W * 0.88 / m.width); ch = ref * fs / 100; base = H / 2 + (asc - dsc) * fs / 200; }
    const font = `700 ${fs}px ${FAM}`; lw = big ? Math.max(12, ch * 0.15) : Math.max(12, fs * 0.17);   // ปากกาหนาขึ้น (ครูแจ้งเขียนยาก)
    // เส้นบรรทัด 4 เส้นแบบสมุดคัดลายมือ + ตัวอักษรจาง
    g.strokeStyle = '#cfe0ff'; g.lineWidth = 2; (big ? [[base - ch, 1], [base, 0]] : [[H * 0.2, 0], [H * 0.42, 1], [H * 0.7, 0], [H * 0.9, 0]]).forEach(([y, dash]) => { g.setLineDash(dash ? [8, 8] : []); g.beginPath(); g.moveTo(8, y); g.lineTo(W - 8, y); g.stroke(); }); g.setLineDash([]);
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#cbd6f2'; g.fillText(w, W / 2, base);
    g.setLineDash([6, 7]); g.lineWidth = Math.max(3, fs * 0.025); g.strokeStyle = '#7f93c8'; g.strokeText(w, W / 2, base); g.setLineDash([]);
    // หน้ากากตรวจ (ความละเอียดต่ำ): ตัวอักษรเต็ม + ตัวอักษรขยาย (ขอบเผื่อ)
    const mask = (extra) => { const cv = document.createElement('canvas'); cv.width = mw; cv.height = mh; const x = cv.getContext('2d'); x.scale(1 / S, 1 / S); x.font = font; x.textAlign = 'center'; x.fillStyle = '#000'; x.strokeStyle = '#000'; x.lineJoin = 'round'; x.fillText(w, W / 2, base); if (extra) { x.lineWidth = extra; x.strokeText(w, W / 2, base); } return x.getImageData(0, 0, mw, mh).data; };
    core = mask(0); wide = mask(lw * 3.2); k.lineWidth = lw;
    const on = (x, y) => x >= 0 && y >= 0 && x < mw && y < mh && core[(y * mw + x) * 4 + 3] > 100, cand = [];
    for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) if (on(x, y) && on(x - 1, y) && on(x + 1, y) && on(x, y - 1) && on(x, y + 1)) cand.push([x * S + S / 2, y * S + S / 2]);
    fun.place(cand, Math.max(3, Math.min(8, [...w].length * 2 + 2)), lw);
    };
    const latin = !th && /[A-Za-z]/.test(w);
    guide(latin ? cased(w) : w);
    let last = null, inked = false;
    ic.addEventListener('pointerdown', (e) => { if (!c.live()) return; ic.setPointerCapture(e.pointerId); const b = ic.getBoundingClientRect(); last = [e.clientX - b.left, e.clientY - b.top]; k.beginPath(); k.arc(last[0], last[1], lw / 2, 0, 7); k.fillStyle = fun.ink(last, last); k.fill(); inked = true; });
    ic.addEventListener('pointermove', (e) => { if (!last) return; e.preventDefault(); const b = ic.getBoundingClientRect(), p = [e.clientX - b.left, e.clientY - b.top]; k.strokeStyle = fun.ink(last, p); k.beginPath(); k.moveTo(last[0], last[1]); k.lineTo(p[0], p[1]); k.stroke(); last = p; });
    let idle = 0; const okb = card.querySelector('.ok');
    ic.addEventListener('pointerdown', () => { clearTimeout(idle); Coach.clear(); });
    const lift = () => { if (!last) return; last = null; clearTimeout(idle); idle = setTimeout(() => { if (c.live() && inked && okb.isConnected) Coach.point(okb); }, 1400); }; ic.addEventListener('pointerup', lift); ic.addEventListener('pointercancel', lift);
    // ทับเส้น = ช่องของตัวอักษรที่มีหมึก / ช่องตัวอักษรทั้งหมด · มั่ว = หมึกนอกขอบเผื่อ / หมึกทั้งหมด
    const score = () => { const cv = document.createElement('canvas'); cv.width = mw; cv.height = mh; const x = cv.getContext('2d'); x.drawImage(ic, 0, 0, mw, mh); const d = x.getImageData(0, 0, mw, mh).data;
      let tot = 0, hit = 0, ink = 0, out = 0; for (let i = 3; i < d.length; i += 4) { const a = d[i] > 40; if (core[i] > 100) { tot++; if (a) hit++; } if (a) { ink++; if (wide[i] < 50) out++; } }
      return { cover: tot ? hit / tot : 0, mess: ink ? out / ink : 1 }; };
    c.setReplay(() => c.say([].concat(it.au || []))); c.say([].concat(it.au || []));
    let tries = 0;
    return new Promise(res => {
      card.querySelector('.clr').onclick = () => { Sfx.play('click'); k.clearRect(0, 0, W, H); inked = false; fun.reset(); };
      caseBar(card, latin ? w : null, () => { if (!c.live()) return; clearTimeout(idle); Coach.clear(); k.clearRect(0, 0, W, H); last = null; inked = false; tries = 0; guide(cased(w)); });
      card.querySelector('.ok').onclick = () => { if (!c.live()) return; const s = score(); E.lastScore = s;
        // เด็กเล็กเขียนยังไม่นิ่ง: ครั้งที่ 3 ขอแค่เขียนจริงก็ผ่าน ไม่ให้ติดอยู่ที่หน้านี้
        if (inked) tries++;
        if (inked && ((s.cover >= 0.5 && s.mess <= 0.42) || tries >= 3)) { clearTimeout(idle); Coach.clear(); fun.celebrate(); pad.classList.add('yay'); res(true); return; }
        c.oops(); Sfx.play('wrong'); shake(pad); c.say([rv('e2_write_more')]); };
    });
  }

  /* ---------- แต่งประโยค: ภาพ + เสียงประโยค › ลากคำลงช่องตามลำดับ (มีคำหลอก 1 คำ) ---------- */
  async function sent(it, card, c) {
    const end = /[.?!]$/.test(it.t) ? it.t.slice(-1) : '', ws = (end ? it.t.slice(0, -1) : it.t).split(' ');
    const pool = Object.values(Kq.E2.sents).map(s => s.t.replace(/[.?!]$/, '').split(' ')).flat().filter(x => /^[a-z]+$/.test(x) && ws.indexOf(x) < 0 && ws.map(y => y.toLowerCase()).indexOf(x.toLowerCase()) < 0 && !/^[A-Z]/.test(x));
    const extra = shuffle([...new Set(pool)]).slice(0, 1);
    card.innerHTML = `<div class="ew-row col"><img class="ew-pic" src="assets/pic/eng/${it.img}.webp" alt=""><div class="ew-slots sen">${ws.map((x, i) => `<span class="ew-slot wd" data-i="${i}"></span>`).join('')}<b class="ew-end">${esc(end)}</b></div></div>
      <div class="ew-tray">${shuffle(ws.concat(extra)).map(x => `<button class="kb ew-tile wd" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
    const slots = [...card.querySelectorAll('.ew-slot')];
    c.setReplay(() => c.say([it.au])); c.say([it.au]);
    return new Promise(res => {
      const next = () => slots.find(s => !s.classList.contains('full'));
      const place = (tile, slot) => {
        if (!c.live()) return;
        slot = slot || next(); if (!slot) return;
        if (slot !== next() || ws[+slot.dataset.i] !== tile.dataset.v) { c.oops(); shake(tile); Sfx.play('wrong'); return; }
        slot.textContent = tile.dataset.v; slot.classList.add('full'); tile.classList.add('used'); Sfx.play('click');
        if (!next()) res(true);
      };
      card.querySelectorAll('.ew-tile').forEach(t => drag(t, { drop: (el, s) => s ? place(el, s) : null, tap: (el) => place(el, null) }));
    });
  }
  /* ---------- ระบายสี (เรื่องสี เกาะไทย): ภาพขาวดำ › ลากหม้อสีที่ถูกไปวางบนภาพ ภาพจึงมีสีจริง ---------- */
  const CL = () => Kq.COL.colors, pot = (c) => `<img alt="" draggable="false" src="assets/pic/eng/${CL()[c].pic}.webp"><b>${esc(CL()[c].th)}</b>`;
  async function paint(it, card, c) {
    card.innerHTML = `<div class="ew-row"><div class="ew-slot ew-pslot"><img class="ew-pic gray" src="assets/pic/eng/${it.img}.webp" alt=""></div></div>
      <div class="ew-tray">${it.pots.map(p => `<button class="kb ew-tile pot" data-v="${p}">${pot(p)}</button>`).join('')}</div>`;
    const slot = card.querySelector('.ew-pslot');
    c.setReplay(() => c.say([rv('k_paint')]));   // ฟังซ้ำ = คำสั่ง ไม่บอกชื่อสี (ไม่เฉลย)
    return new Promise(res => {
      const place = (tile) => { if (!c.live() || slot.classList.contains('full')) return;
        if (tile.dataset.v !== it.color) { c.oops(); shake(tile); Sfx.play('wrong'); return; }
        slot.classList.add('full'); slot.querySelector('img').classList.remove('gray'); tile.classList.add('used'); Sfx.play('click'); setTimeout(() => res(true), 700); };
      card.querySelectorAll('.ew-tile').forEach(t => drag(t, { drop: (el, s) => s ? place(el) : null, tap: (el) => place(el) }));
    });
  }
  /* ---------- จัดของตามสี: ตะกร้าสี 2–3 ใบ › ลากของแต่ละชิ้นไปตะกร้าสีเดียวกัน ---------- */
  async function sort(it, card, c) {
    const OC = Kq.COL.objc;
    card.innerHTML = `<div class="ew-bins">${it.bins.map(b => `<div class="ew-slot ew-bin" data-c="${b}">${pot(b)}<span class="got"></span></div>`).join('')}</div>
      <div class="ew-tray">${it.objs.map(o => `<button class="kb ew-tile obj" data-v="${o}"><img alt="" draggable="false" src="assets/pic/eng/${o}.webp"></button>`).join('')}</div>`;
    const tiles = [...card.querySelectorAll('.ew-tile')];
    c.setReplay(() => c.say([rv('k_sort')]));
    return new Promise(res => {
      const place = (tile, bin) => { if (!c.live()) return;
        if (!bin) { shake(tile); return; }   // แตะเฉย ๆ ยังไม่รู้ว่าจะใส่ตะกร้าไหน ให้ลากไป
        if (OC[tile.dataset.v] !== bin.dataset.c) { c.oops(); shake(tile); Sfx.play('wrong'); return; }
        bin.querySelector('.got').insertAdjacentHTML('beforeend', `<img alt="" src="assets/pic/eng/${tile.dataset.v}.webp">`); tile.classList.add('used'); Sfx.play('click');
        if (tiles.every(t => t.classList.contains('used'))) setTimeout(() => res(true), 500); };
      tiles.forEach(t => drag(t, { drop: (el, s) => place(el, s), tap: (el) => place(el, null) }));
    });
  }
  return E;
})();

/* ---- 90-app.js ---- */
/* ===== ตัวเกม: จำค่า (ชั้น ตัวละคร ดาว เพื่อน) ในเครื่อง ไม่มีล็อกอิน ไม่เก็บข้อมูลส่วนตัว ===== */
const KApp = (() => {
  const A = {};
  const KEY = 'kinder_hero_v1', ROUND = 6;
  const HEROES = ['student_m', 'student_f', 'explorer', 'chef', 'ranger', 'winter', 'pirate', 'space', 'wizard', 'knight', 'royal'].filter(id => (Catalog.chars || []).some(c => c.id === id));
  let save = { hero: HEROES[0], friends: [], stars: 0, done: {}, rounds: 0, lesson: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') save = Object.assign(save, s); } catch (e) { }
  if (HEROES.indexOf(save.hero) < 0) save.hero = HEROES[0];
  if (!Array.isArray(save.friends)) save.friends = []; if (!save.done || typeof save.done !== 'object') save.done = {}; if (!save.lesson || typeof save.lesson !== 'object') save.lesson = {};
  if (!save.story || typeof save.story !== 'object') save.story = {};
  if (!save.ls || typeof save.ls !== 'object') save.ls = {};
  if (save.ver !== 3) { save.lesson = {}; save.ls = {}; save.done = {}; save.ver = 3; }   // 10 ธ.ค. 69 แบ่งแค่วิชา › เรื่อง ไม่แบ่งชั้น: ลำดับบทเดิมไม่ตรงแล้ว เริ่มนับบทใหม่ (ดาว เพื่อน ชุด คงเดิม)
   // ดาวรายบท { 'thai2': { 0: 3, 1: 2 } }   // นิทานที่อ่านจบแล้ว { id: จำนวนครั้ง }
  /* 10 ธ.ค. 69 ห้องแต่งตัว: ดาวที่ได้จากการตอบถูก = แต้มแลกชุด (ดาวสะสมไม่ลด ใช้ไปเก็บใน spent) · เลือกเป็นเด็กชาย/เด็กหญิงได้ · ชิ้นส่วนผสมข้ามชุดได้ */
  if (typeof save.spent !== 'number') save.spent = 0; if (!Array.isArray(save.own)) save.own = []; if (!save.look || typeof save.look !== 'object') save.look = {};
  if (save.gender !== 'm' && save.gender !== 'f') save.gender = null;
  const DSLOTS = ['hair', 'hat', 'top', 'bottom', 'shoes', 'back', 'acc'], SLOT_TH = { hair: 'ทรงผม', hat: 'หมวก', top: 'เสื้อ', bottom: 'กางเกง', shoes: 'รองเท้า', back: 'สะพายหลัง', acc: 'ของแต่ง' };
  const SLOT_P = { hair: 5, hat: 8, top: 10, bottom: 8, shoes: 6, back: 10, acc: 6 }, FREE = ['student_m', 'student_f'];
  /* 10 ธ.ค. 69 ครูสั่ง: เพิ่มความหลากหลายของไอเทม › ชุดสีใหม่ทีละชิ้น (ชิ้นส่วนเดิมของ Grab3D คนละสี) ราคาคงที่ ไม่แพงขึ้นตามลำดับ */
  const XTRA = [];
  (() => { const C = { red: ['แดง', '#ff5a5a'], yellow: ['เหลือง', '#ffd23f'], green: ['เขียว', '#4cc47a'], pink: ['ชมพู', '#ff8fc0'], sky: ['ฟ้า', '#5ec8ff'], purple: ['ม่วง', '#a77bff'], orange: ['ส้ม', '#ff9a3d'], navy: ['กรม', '#2f3e6e'], white: ['ขาว', '#fbf8f3'], brown: ['น้ำตาล', '#8a5a2b'], black: ['ดำ', '#2b2630'], gold: ['ทอง', '#f0c03a'] };
    const add = (slot, part, nm, col, sec, acc, extra) => { const id = 'kx_' + part + '_' + col; const g = {}; g[slot] = Object.assign({ part, colors: { primary: C[col][1], secondary: sec || '#fbf8f3', accent: acc || '#ffd23f' } }, extra || {});
      XTRA.push(id); Catalog.chars.push({ id, th: nm + 'สี' + C[col][0], parts: [slot], g, kx: 1 }); };
    [['hair_spiky', 'ผมตั้งชี้', 'black'], ['hair_spiky', 'ผมตั้งชี้', 'brown'], ['hair_curly', 'ผมหยิก', 'pink'], ['hair_long', 'ผมยาว', 'gold'], ['hair_buns', 'ผมมวยคู่', 'brown'], ['hair_ponytail', 'ผมหางม้า', 'black']]
      .forEach(([p, n, c]) => { const id = 'kx_' + p + '_' + c; XTRA.push(id); Catalog.chars.push({ id, th: n + 'สี' + C[c][0], parts: ['hair'], g: { hair: { part: p, color: C[c][1], colors: { accent: '#ff8fc0' } } }, kx: 1 }); });
    ['red', 'yellow', 'green', 'pink', 'sky'].forEach(c => add('top', 'top_tshirt', 'เสื้อยืด', c, C[c][1], '#fbf8f3'));
    ['pink', 'green'].forEach(c => add('top', 'top_sweater', 'เสื้อไหมพรม', c, '#fbf8f3', '#ffd23f'));
    ['red', 'sky', 'green'].forEach(c => add('bottom', 'bottom_shorts', 'กางเกงขาสั้น', c, '#fbf8f3'));
    ['pink', 'yellow', 'purple'].forEach(c => add('bottom', 'bottom_skirt', 'กระโปรง', c, '#fbf8f3'));
    ['red', 'pink', 'green', 'yellow'].forEach(c => add('shoes', 'shoes_sneakers', 'รองเท้าผ้าใบ', c, '#fbf8f3', '#fbf8f3'));
    ['pink', 'sky'].forEach(c => add('hat', 'hat_beanie', 'หมวกไหมพรม', c, '#fbf8f3', '#ffd23f'));
    add('hat', 'hat_wizard', 'หมวกพ่อมด', 'pink', '#ffd23f', '#fbf8f3'); add('hat', 'hat_explorer', 'หมวกนักสำรวจ', 'green', '#8a5a2b', '#ffd23f');
    ['red', 'green', 'purple', 'yellow'].forEach(c => add('back', 'back_backpack', 'กระเป๋าเป้', c, '#2f3e6e', '#ffd23f', { colors: { primary: C[c][1], secondary: '#2f3e6e', accent: '#fbf8f3', metal: '#e8c15a' } }));
    add('back', 'back_teddy', 'ตุ๊กตาหมี', 'pink', '#fbf8f3', '#ff5a5a'); add('back', 'back_wings', 'ปีกนางฟ้า', 'pink', '#fbf8f3', '#ffd23f'); add('back', 'back_wings', 'ปีกนางฟ้า', 'gold', '#fff3c4', '#fbf8f3');
    // แว่นตาเปลี่ยนสีไม่ได้ (โมเดลกรอบทองตายตัว) จึงไม่ใส่
    // 10 ธ.ค. 69 รอบ 2 ครูสั่งชุดแฟชั่นเยอะ ๆ: ชิ้นส่วน Grab3D ทุกทรงหลายสี (ไม่ซ้ำของเดิม)
    const has = (id) => XTRA.indexOf(id) >= 0;
    const HAIR_N = { hair_bob: 'ผมบ็อบ', hair_braids: 'ผมเปีย', hair_buns: 'ผมมวยคู่', hair_curly: 'ผมหยิก', hair_long: 'ผมยาว', hair_ponytail: 'ผมหางม้า', hair_spiky: 'ผมตั้งชี้', hair_tousled: 'ผมยุ่งน่ารัก' };
    [['hair_bob', ['pink', 'purple', 'gold']], ['hair_braids', ['brown', 'gold', 'red']], ['hair_buns', ['pink', 'sky']], ['hair_curly', ['brown', 'gold', 'purple']], ['hair_long', ['pink', 'sky', 'purple']],
      ['hair_ponytail', ['gold', 'red', 'sky']], ['hair_spiky', ['gold', 'sky', 'red']], ['hair_tousled', ['brown', 'gold', 'green']]].forEach(([p, cs]) => cs.forEach(c => { const id = 'kx_' + p + '_' + c; if (has(id)) return;
        XTRA.push(id); Catalog.chars.push({ id, th: HAIR_N[p] + 'สี' + C[c][0], parts: ['hair'], g: { hair: { part: p, color: C[c][1], colors: { accent: '#ff8fc0' } } }, kx: 1 }); }));
    const many = (slot, part, nm, cols, sec, acc, metal) => cols.forEach(c => { if (has('kx_' + part + '_' + c)) return; add(slot, part, nm, c, sec === 'same' ? C[c][1] : sec, acc, metal ? { colors: { primary: C[c][1], secondary: sec === 'same' ? C[c][1] : sec, accent: acc, metal } } : null); });
    many('hat', 'hat_beanie', 'หมวกไหมพรม', ['red', 'yellow', 'green', 'purple'], '#fbf8f3', '#ffd23f');
    many('hat', 'hat_crown', 'มงกุฎ', ['pink', 'sky', 'purple'], '#ffd23f', '#ff5a5a');
    many('hat', 'hat_wizard', 'หมวกพ่อมด', ['sky', 'purple', 'green'], '#ffd23f', '#fbf8f3');
    many('hat', 'hat_explorer', 'หมวกนักสำรวจ', ['pink', 'sky'], '#fbf8f3', '#ffd23f');
    many('hat', 'hat_pirate', 'หมวกโจรสลัด', ['red', 'purple'], '#ffd23f', '#fbf8f3');
    many('hat', 'hat_space', 'หมวกอวกาศ', ['pink', 'yellow'], '#fbf8f3', '#5ec8ff');
    many('top', 'top_tshirt', 'เสื้อยืด', ['orange', 'purple', 'navy'], 'same', '#fbf8f3');
    many('top', 'top_sweater', 'เสื้อไหมพรม', ['sky', 'yellow', 'purple', 'red'], '#fbf8f3', '#ffd23f');
    many('top', 'top_tunic', 'เสื้อคลุมสั้น', ['pink', 'sky', 'green'], '#fbf8f3', '#ffd23f');
    many('top', 'top_robe', 'เสื้อคลุมยาว', ['pink', 'sky', 'purple'], '#ffd23f', '#fbf8f3');
    many('top', 'top_spacesuit', 'ชุดอวกาศ', ['pink', 'orange'], '#fbf8f3', '#5ec8ff');
    many('bottom', 'bottom_pants', 'กางเกงขายาว', ['sky', 'pink', 'purple', 'green'], '#fbf8f3');
    many('bottom', 'bottom_cargo', 'กางเกงกระเป๋าข้าง', ['green', 'navy', 'orange'], '#fbf8f3');
    many('bottom', 'bottom_puffy', 'กางเกงพอง', ['pink', 'sky', 'yellow'], '#fbf8f3');
    many('bottom', 'bottom_shorts', 'กางเกงขาสั้น', ['yellow', 'pink', 'purple'], '#fbf8f3');
    many('bottom', 'bottom_skirt', 'กระโปรง', ['sky', 'green', 'red'], '#fbf8f3');
    many('shoes', 'shoes_sneakers', 'รองเท้าผ้าใบ', ['sky', 'purple', 'orange'], '#fbf8f3', '#fbf8f3');
    many('shoes', 'shoes_boots', 'รองเท้าบูต', ['pink', 'red', 'yellow', 'sky'], '#fbf8f3', '#ffd23f');
    many('shoes', 'shoes_curly', 'รองเท้าปลายงอน', ['pink', 'gold', 'green'], '#fbf8f3', '#ffd23f');
    many('back', 'back_cape', 'ผ้าคลุม', ['red', 'pink', 'sky', 'purple', 'gold'], '#fbf8f3', '#ffd23f');
    many('back', 'back_wings', 'ปีกนางฟ้า', ['sky', 'purple', 'green'], '#fbf8f3', '#ffd23f');
    many('back', 'back_teddy', 'ตุ๊กตาหมี', ['sky', 'yellow', 'brown'], '#fbf8f3', '#ff5a5a');
    many('back', 'back_backpack', 'กระเป๋าเป้', ['pink', 'sky', 'orange'], '#2f3e6e', '#ffd23f', '#e8c15a');
    many('back', 'back_jetpack', 'เป้จรวด', ['pink', 'sky', 'yellow'], '#fbf8f3', '#ff9a3d', '#c8d0dc');
  })();
  const baseOf = () => save.gender === 'f' ? 'student_f' : 'student_m';
  const heroLook = (over) => { const base = baseOf(), c = Catalog.chars.find(x => x.id === base), l = { base };
    DSLOTS.forEach(s => { const v = over && over[s] !== undefined ? over[s] : save.look[s]; l[s] = v != null ? v : (c.parts.includes(s) ? base : 'none'); }); return l; };
  const coins = () => Math.max(0, save.stars - save.spent);
  /* 10 ธ.ค. 69 รอบ 2 ครูสั่ง: ดาวเดียวใช้ร่วมกันทั้งเกม + ปรับสมดุล
     ได้ดาว: เรียนรู้ ได้ถึง 9 · ฝึกตอบ 6 · ฟองสบู่ 6 · จับคู่ 3 · อ่านนิทานจบ 3 · เกมในลานเล่น เกมละ 1 (วันละไม่เกิน 6 การเรียนจึงเป็นทางหลัก)
     ใช้ดาว: ชุดสีใหม่ 5 ถึง 10 · ชุดอาชีพ 8 ถึง 40 · ไข่สุ่มเพื่อน 15 · ซองสติกเกอร์ 5 · ของแต่งฉาก 3 */
  const PLAY_CAP = 6, today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const earnPlay = (n) => { if (save.playDay !== today()) { save.playDay = today(); save.playGot = 0; } const k = Math.max(0, Math.min(n, PLAY_CAP - (save.playGot || 0))); save.playGot = (save.playGot || 0) + k; save.stars += k; store(); return k; };
  const spend = (n) => { if (coins() < n) return false; save.spent += n; store(); return true; };
  const items = (slot) => { const paid = Catalog.chars.filter(c => FREE.indexOf(c.id) < 0); const out = [];
    if (['hat', 'back', 'acc'].includes(slot)) out.push({ id: 'none', slot, price: 0, th: 'ไม่ใส่' });
    Catalog.chars.forEach(c => { if (!c.parts.includes(slot) || (slot === 'bottom' && c.dress)) return; const i = paid.indexOf(c);
      out.push({ id: c.id, slot, th: c.th, price: i < 0 ? 0 : c.kx ? SLOT_P[slot] : SLOT_P[slot] * (1 + Math.floor(paid.filter(x => !x.kx).indexOf(c) / 2)), thumb: 'assets/dress/' + slot + '_' + c.id + '.webp', fb: Models.thumb(c.id, slot) }); });
    return out; };
  const owns = (it) => it.price === 0 || save.own.indexOf(it.slot + ':' + it.id) >= 0;
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { } };
  let greeted = false, busy = false;

  A.home = async function () {
    Kid.stop(); Voice.stop();
    await Kid.home({ hero: heroLook(), friends: save.friends, theme: 'CS' });
    if (!save.gender) return A.gender(true);
    KUI.home({ save, subjects: Kq.SUBJ,
      onPlay: (k) => A.topics(k),
      coins: coins(), onHero: () => A.dress(), onYard: () => A.yard(),
      onProgress: () => A.progress(),
      onMute: () => { Sfx.mute(!Sfx.muted()); Voice.on = !Sfx.muted(); if (!Voice.on) Voice.stop(); }
    });
    Voice.on = !Sfx.muted();
    if (Coach.on()) { if (Coach.at('home', document.querySelector(`.ki[data-s="${recSubj()}"]`))) return; }
    // ทักทายเมื่อเด็กแตะจอครั้งแรก (เบราว์เซอร์ไม่ให้เล่นเสียงก่อนแตะ)
    if (!greeted) { const hi = () => { removeEventListener('pointerdown', hi, true); if (!greeted) { greeted = true; if (!document.querySelector('.kh-hud')) Voice.say('thai', ['cats']); } }; addEventListener('pointerdown', hi, true); }
  };

  /* เกาะ › เลือกเรื่อง (10 ธ.ค. 69 ครูสั่ง แบ่งแค่วิชากับเรื่อง ไม่แบ่งชั้น) · เรื่องที่แนะนำ = เรื่องแรกที่ยังเรียนไม่ครบ */
  const faceOf = (subj, L) => { const les = Kq.lesson(subj, L), f = les.teach[0].face; return Kid.faceHTML(f.img ? { img: f.img } : f.cnt ? { cnt: { n: Math.min(3, f.cnt.n), obj: f.cnt.obj } } : { g: f.g }, les.set); };
  const doneIn = (subj, tp) => { const ls = save.ls[subj] || {}; let n = 0; for (let L = tp.start; L < tp.start + tp.count; L++) if (ls[L] > 0) n++; return n; };
  A.topics = async function (subj) {
    if (busy) return; busy = true; greeted = true; Voice.stop(); KUI.clear(); KUI.busy(true);
    try { await Kid.home({ hero: heroLook(), friends: save.friends, theme: 'CS' }); } finally { KUI.busy(false); busy = false; }
    const S = Kq.SUBJ[subj], tps = Kq.topics(subj).map(tp => Object.assign(tp, { done: doneIn(subj, tp), face: faceOf(subj, tp.start) }));
    const rec = (tps.find(tp => tp.done < tp.count) || tps[0]).i;
    KUI.topics({ subj, title: S.th, color: S.color, topics: tps, rec, onBack: () => { Sfx.play('click'); A.home(); }, onPick: (i) => { Sfx.play('click'); A.map(subj, i); } });
    if (!Coach.at('topics', document.querySelector('.kt.rec') || document.querySelector('.kt'))) Voice.say('thai', ['read/p_topic']);
  };
  /* แผนที่บทของเรื่อง: ทางหิน 8 บทต่อหน้า แตะบท › ฮีโร่เดินไป › เลือกโหมด (L ในแผนที่ = ลำดับในเรื่อง · Lg = ลำดับในวิชา) */
  let mapHelped = false;
  // ฉากของแต่ละเรื่อง ไม่ซ้ำกันในวิชาเดียว (ซ้ำชนิดได้แต่เป็นฉากเย็นไฟประดับ)
  const PLACE = { thai: ['park', 'fair', 'meadow', 'beach', 'farm', 'candy', 'garden', 'river', 'fair:night', 'park:night', 'candy'], math: ['candy', 'farm', 'fair', 'park', 'beach'], eng: ['garden', 'river', 'meadow', 'park:night'] };
  A.map = async function (subj, ti) {
    if (busy) return; busy = true; greeted = true; Voice.stop(); KUI.clear(); KUI.busy(true);
    if (ti == null) ti = Kq.topicOf(subj, A.lastL && A.lastL[subj] != null ? A.lastL[subj] : 0);
    const S = Kq.SUBJ[subj], tp = Kq.topics(subj)[ti], total = tp.count, G = (L) => tp.start + L, ls = save.ls[subj] || {};
    // ไม่ล็อกบท: next = บทแรกในเรื่องที่ยังไม่ได้ดาว (เต้นเรียกให้เห็น)
    let next = 0; while (next < total - 1 && ls[G(next)] > 0) next++;
    const lab = (L) => Kq.label(subj, G(L)), last = A.lastL && A.lastL[subj];
    const hud = KUI.mapHud({ subj, title: tp.name, color: S.color, island: S.th, onBack: () => { Sfx.play('click'); A.topics(subj); }, onHelp: () => Voice.say('thai', ['read/p_map']),
      onPage: (d) => { Sfx.play('click'); Kid.mapPage(Kid.mapDebug().page + d, 0); } });
    try {
      await Kid.map({ theme: S.theme, place: PLACE[subj][ti % PLACE[subj].length], hero: heroLook(), color: S.color, total, next, cur: last != null && last >= tp.start && last < tp.start + total ? last - tp.start : next,
        stars: (L) => ls[G(L)] || 0, face: (L) => faceOf(subj, G(L)), label: lab, onPage: (p, n) => hud.page(p, n),
        onPick: (L) => {
          const les = Kq.lesson(subj, G(L));
          KUI.modes({ L, label: lab(L), story: les.kind === 'story', ew: les.kind === 'ew' && les.ew, preview: les.teach.map(t => `<span class="kf${t.face.g != null && (t.face.img || t.face.cnt) ? ' mix' : ''}">${Kid.faceHTML(t.face, les.set)}</span>`).join(''), onPick: (m) => A.play(subj, G(L), m) });
          if (!Coach.at('mode', document.querySelector('.km-m[data-m=learn]'))) Voice.say('thai', ['read/p_mode']);
        } });
    } finally { KUI.busy(false); busy = false; }
    if (Coach.at('map', document.querySelector('.km.next') || document.querySelector('.km:not(.done)') || document.querySelector('.km'))) { mapHelped = true; return; }
    if (!mapHelped) { mapHelped = true; Voice.say('thai', ['read/p_map']); }
  };

  /* เล่น 1 บท: mode = learn (3 ขั้น) | practice (ฝึกตอบ) | bubble | match (มินิเกม) */
  A.play = async function (subj, L, mode) {
    if (busy) return; busy = true; greeted = true; mode = mode || 'learn';
    const toured = Coach.ended() && Coach.done();
    const S = Kq.SUBJ[subj], lkey = subj;
    if (L == null) L = Math.min(Kq.count(subj) - 1, save.lesson[lkey] || 0);
    const lesson = Kq.lesson(subj, L); A.lastL = A.lastL || {}; A.lastL[lkey] = L;
    if (lesson.kind === 'story' && mode === 'learn') {
      let read = false; busy = false; Voice.stop(); Sfx.play('click'); KUI.clear();
      const s = (KH_DATA.read.stories || []).find(x => x.id === lesson.story);
      KUI.story({ story: s, quiz: true, say: (seq) => Voice.say('thai', seq), onDone: () => { read = true; save.story[s.id] = (save.story[s.id] || 0) + 1; store(); },
        onClose: () => read ? A.play(subj, L, 'practice') : A.map(subj) });
      return;
    }
    const left = Friends.LIST.filter(f => save.friends.indexOf(f.id) < 0), fr = left.length ? left[0] : Friends.LIST[save.rounds % Friends.LIST.length];
    const wi = Kq.writeItems(lesson), wLesson = () => ({ kind: 'ew', ew: 'write', title: 'หัดเขียน', set: lesson.set, items: wi, intro: ['read/e2_write'], teach: lesson.teach });
    if (mode === 'write' && !wi.length) mode = 'learn';
    const ew = (lesson.kind === 'ew' && mode === 'learn') || mode === 'write';   // แผงงาน (สะกด เขียน แต่งประโยค ระบายสี จัดของ) = โหมดเรียน · โหมดอื่นใช้คำถามของบทเดียวกัน
    Voice.stop(); Sfx.play('click'); KUI.clear(); KUI.busy(true);
    const as = Kq.assets(lesson); Voice.preload(S.set, as.audio.concat(KH_DATA[S.set].say.praise, KH_DATA[S.set].say.wrong, [KH_DATA[S.set].say.again, KH_DATA[S.set].say.win]));
    await Promise.all(as.img.map(Kid.loadImg));
    let hud = null;
    const ui = { stim: (q) => hud && hud.stim(q), star: (n) => hud && hud.star(n), phase: (p) => hud && hud.phase(p) };
    const say = (seq) => Voice.say(S.set, seq);
    if (ew) await Kid.home({ theme: S.theme, hero: heroLook(), friends: [] });
    const steps = mode === 'bubble' ? { steps: ['ยิงฟองสบู่'], per: 6 } : mode === 'match' ? { steps: ['จับคู่การ์ด'], per: 3 } : mode === 'practice' ? { steps: lesson.kind === 'story' ? ['อ่านพร้อมครู', 'อ่านเอง'] : ['ฝึกด้วยกัน', 'ทำเอง'], shift: 1 } : {};
    if (!ew) hud = KUI.hud(Object.assign({ onBack: () => { Sfx.play('click'); Kid.stop(); A.map(subj); }, onReplay: () => Kid.replay() }, steps));
    busy = false;
    let r = null;
    /* พาหนะส่งคำตอบหมุนเวียนตามบท: บทติดกันไม่ซ้ำกัน แต่ละเกาะเริ่มคนละแบบ */
    const carrier = Rail.MODES[(({ thai: 0, math: 2, eng: 5 }[subj] || 0) + (+L || 0)) % Rail.MODES.length];
    try { const o = { lesson: mode === 'write' ? wLesson() : lesson, ui, say, theme: S.theme, hero: heroLook(), friend: fr.id, mode, carrier, onBack: () => A.map(subj) }; const p = ew ? Ework.run(o) : mode === 'bubble' ? Kid.bubble(o) : mode === 'match' ? Kid.match(o) : Kid.play(o); KUI.busy(false); r = await p; }
    catch (e) { console.error(e); KUI.busy(false); return A.home(); }
    if (!r) return; // เด็กกดกลับกลางรอบ
    const isNew = save.friends.indexOf(fr.id) < 0;
    if (isNew) save.friends.push(fr.id);
    save.stars += r.stars; save.rounds++;
    const gotSt = r.rate >= 1 ? Yard.giveSticker(save, 1) : [];   // เรียนจบบทได้สติกเกอร์ใหม่ 1 ใบ (ไปแปะในสมุดสะสม)
    save.ls[lkey] = save.ls[lkey] || {}; save.ls[lkey][L] = Math.max(save.ls[lkey][L] || 0, r.rate);
    if (mode === 'learn' || mode === 'practice') save.lesson[lkey] = Math.max(save.lesson[lkey] || 0, L + 1);
    save.done[lkey] = Math.max(save.done[lkey] || 0, r.rate); store();
    // 12 ธ.ค. 69 ครูแจ้ง "ตอนเล่นไม่เจอการเขียนเลย": จบบทแล้วหัดเขียนของที่เพิ่งเรียน (กดกลับ = ข้ามไปหน้าสรุป คะแนนที่ได้ไม่หาย)
    if (mode !== 'write' && wi.length && document.querySelector('.kh-hud')) {
      await Voice.idle(); if (!document.querySelector('.kh-hud')) return;
      await new Promise((go, no) => { Ework.run({ lesson: wLesson(), ui, say, onBack: () => go() }).then(go, no); });   // กดกลับ: Ework.run ไม่จบเอง ต้องปล่อยจาก onBack
      Ework.stop();   // เก็บกระดานเขียนก่อนขึ้นหน้าสรุปคะแนน
      // บทสะกดคำ/แต่งประโยคใช้กระดานเดียวกันเป็นฉากหลัก › เก็บแล้วต้องเหลือชั้น HUD ว่างไว้ ไม่งั้นหน้าสรุปคะแนนไม่ขึ้น
      if (!document.querySelector('.kh-hud')) document.getElementById('ui').insertAdjacentHTML('beforeend', '<div class="kh-hud"></div>');
    }
    say([KH_DATA[S.set].say[r.rate === 3 ? 'win3' : 'win']].concat(toured ? [400, 'read/p_tour_done'] : []));
    document.querySelector('.kh-back') && (document.querySelector('.kh-back').hidden = true); document.querySelector('.kh-ear') && (document.querySelector('.kh-ear').hidden = true);
    setTimeout(() => { if (!document.querySelector('.kh-hud')) return; const sid = lesson.kind === 'story' ? lesson.story : null;   // บทอ่านเรื่อง: ปุ่มเปิดนิทานเรื่องนั้นอ่านอีกครั้ง
      KUI.end({ rate: r.rate, learned: r.learned, set: r.set, newFriend: isNew, friendName: fr.th, friendId: fr.id, sticker: gotSt[0], mapBtn: true, onHome: () => { Sfx.play('click'); A.map(subj); }, onAgain: () => A.play(subj, L, mode), onNext: L + 1 < Kq.count(subj) ? () => A.play(subj, L + 1, mode) : null,
        onStory: sid ? () => { Sfx.play('click'); KUI.clear(); A.story(sid, () => A.map(subj)); } : null }); }, 1100);
  };
  /* นิทาน: เปิดเรื่องตามรหัส ปิดแล้วกลับไปหน้าที่มา */
  A.story = function (id, back) {
    const s = (KH_DATA.read.stories || []).find(x => x.id === id); if (!s) return;
    Voice.stop(); Kid.scope(null);
    KUI.story({ story: s, say: (seq) => Voice.say('thai', seq), onDone: () => { save.story[id] = (save.story[id] || 0) + 1; save.stars += 3; store(); }, onClose: back || (() => A.home()) });
  };
  /* นิทานเรื่องถัดไปของชั้นนี้ (เรื่องที่ยังไม่เคยอ่านก่อน) */
  A.nextStory = () => { const L = Kq.stories(); if (!L.length) return null; return (L.find(s => !save.story[s.id]) || L[Object.keys(save.story).length % L.length]).id; };
  /* ผลการเรียน: ของที่ได้รู้จักจริงย้อนหลัง (สร้างบทเดิมซ้ำจากลำดับบท) */
  A.progress = function () {
    const rows = [];
    for (const k of Object.keys(Kq.SUBJ)) {
      // นับเฉพาะบทที่เล่นจบจริง (save.ls) · แยกความคืบหน้าทีละเรื่อง
      const S = Kq.SUBJ[k], ls = save.ls[k] || {}, played = Object.keys(ls).map(Number).filter(x => ls[x] > 0).sort((a, b) => b - a), seen = new Set(), learned = [];
      for (const l of played) { if (learned.length >= 12) break;
        const L = Kq.lesson(k, l); if (L.kind === 'sum') continue;
        for (const f of L.teach.map(t => t.face)) { const key = (f.g || '') + '|' + (f.img || ''); if (!seen.has(key)) { seen.add(key); learned.push(Object.assign({ _set: L.set }, f)); } }
      }
      rows.push({ th: S.th, color: S.color, n: played.length, total: Kq.count(k), rate: save.done[k] || 0, learned: learned.slice(0, 12), set: S.set,
        topics: Kq.topics(k).map(tp => ({ name: tp.name, done: doneIn(k, tp), count: tp.count })) });
    }
    KUI.progress({ rows, stories: Kq.stories().map(s => ({ id: s.id, title: s.title, read: !!save.story[s.id] })), onStory: (id) => A.story(id, () => A.home()) });
  };
  /* ลานเล่นกับเพื่อนสัตว์ (10 ธ.ค. 69): ใช้ดาวที่เก็บจากการเรียน แลกไข่สุ่ม เล่นเกมฝึกทำตามคำสั่ง */
  A.yard = function () {
    if (busy) return; greeted = true; Voice.stop(); Kid.leave();
    Yard.open({ hero: heroLook(), save, store, coins, spend: (n) => spend(n), earn: (n) => earnPlay(n), onHome: () => A.home(), onLearn: () => A.goLearn(),
      outfits: () => DSLOTS.map(s => { const L = items(s).filter(it => it.id !== 'none'); return { slot: s, th: SLOT_TH[s], total: L.length, own: L.filter(owns).map(it => it.thumb) }; }) });
  };
  /* เลือกเพศครั้งแรก (หรือเปลี่ยนในห้องแต่งตัว) */
  A.gender = function (first) {
    KUI.clear(); Voice.say('thai', ['read/p_gender']);
    KUI.gender({ pick: save.gender, first, onPick: async (g) => { Sfx.play('click'); const ch = save.gender !== g; save.gender = g; if (ch) delete save.look.hair; store(); KUI.busy(true);
      try { await Kid.tryOn(heroLook(), true); } finally { KUI.busy(false); } if (first) A.home(); else A.dress(); } });
  };
  /* ห้องแต่งตัว: แตะของ = ลองใส่ทันที · ของที่มีแล้วใส่เลย · ของใหม่กดแลกด้วยดาว */
  A.dress = async function () {
    if (busy) return; Voice.stop(); Sfx.play('click'); KUI.clear(); Kid.leave(); Kid.dress(true);
    Voice.say('thai', ['read/p_shop']);
    let tab = 'top', trial = null;
    const back = async () => { if (trial) { trial = null; await Kid.tryOn(heroLook()); } };
    const sh = KUI.shop({ slots: DSLOTS.map(s => { const v = heroLook()[s], first = items(s).find(it => it.id !== 'none');   // ไม่ได้ใส่ (เช่น หมวก) › ใช้ภาพชิ้นแรกแบบจาง แท็บทุกอันมีภาพ
        return { id: s, th: SLOT_TH[s], thumb: v && v !== 'none' ? 'assets/dress/' + s + '_' + v + '.webp' : first ? first.thumb : '', off: !(v && v !== 'none') }; }), tab, gender: save.gender,
      coins: coins, items: (s) => items(s).map(it => Object.assign({ own: owns(it), on: heroLook()[s] === it.id }, it)),
      onTab: async (s) => { tab = s; await back(); },
      onGender: () => { Kid.dress(false); A.gender(false); },
      onTap: async (it) => { if (owns(it)) { trial = null; save.look[it.slot] = it.id; store(); Sfx.play('click'); await Kid.tryOn(heroLook()); sh.refresh(); return 'worn'; }
        trial = it; Sfx.play('click'); await Kid.tryOn(heroLook({ [it.slot]: it.id })); return coins() >= it.price ? 'buy' : 'need'; },
      onBuy: async (it) => { if (coins() < it.price) { A.broke(it.price); return false; }
        save.spent += it.price; save.own.push(it.slot + ':' + it.id); save.look[it.slot] = it.id; trial = null; store(); Sfx.play('right'); Voice.say('thai', ['read/p_buy']);
        await Kid.tryOn(heroLook(), true); sh.refresh(); return true; },
      onNeed: () => Voice.say('thai', ['read/p_need']),   // ลองใส่ได้ก่อน กดปุ่ม 'ขาดอีก' แล้วไกด์ค่อยพาไปเรียน
      onClose: async () => { Sfx.play('click'); await back(); Kid.dress(false); A.home(); } });
  };
  /* ไกด์ดาวหมด: พากลับบ้านแล้วชี้ทีละขั้นจนเริ่มเรียน */
  A.goLearn = function () { busy = false; Yard.close(); Kid.dress && Kid.dress(false); KUI.clear(); A.home(); };
  A.broke = (need, onClose) => Coach.broke({ have: coins(), need, onGo: () => A.goLearn(), onClose });
  /* เกาะที่ควรไปเรียน: เกาะที่เรียนไปน้อยที่สุด */
  const recSubj = () => Object.keys(Kq.SUBJ).map(k => [k, Object.keys(save.ls[k] || {}).length]).sort((a, b) => a[1] - b[1])[0][0];
  A.save = () => save;
  A.reset = () => { try { localStorage.removeItem(KEY); } catch (e) { } };
  /* 10 ธ.ค. 69 ปุ่มย้อนกลับของ Android: ไม่ออกจากเกม แต่กดปุ่มกลับที่อยู่บนจอแทน (ปิดหน้าต่างเลือกก่อน) · หน้าแรกไม่มีปุ่มกลับ › ออกตามปกติ
     ใส่ประวัติหน้าตอนเด็กแตะจอ (ต้องมีการแตะ ไม่งั้นเบราว์เซอร์ข้ามรายการนี้) */
  let armed = false;
  addEventListener('pointerdown', () => { if (armed) return; try { history.pushState({ kh: 1 }, ''); armed = true; } catch (e) { } }, true);
  addEventListener('popstate', () => {
    armed = false;
    const vis = (b) => b && b.offsetParent !== null && !b.disabled;
    const b = [...document.querySelectorAll('.kh-pop [data-a=x]')].filter(vis).pop() || [...document.querySelectorAll('#ui .kh-back')].filter(vis).pop();
    if (b) b.click(); else history.back();
  });
  return A;
})();

/* ---- 98-landscape.js ---- */
/* ===== ล็อกจอแนวนอน (ครูสั่ง 10 ธ.ค. 69: หมุนจอไปมาแล้วมีปัญหา ให้เล่นแนวนอนอย่างเดียว) =====
   มือถือ/แท็บเล็ตที่ถือแนวตั้ง › ขึ้นจอบอกให้หมุนเป็นแนวนอน ทับเกมทั้งหมด (คอมไม่ขึ้น แม้หน้าต่างแคบ)
   กดเต็มจอ › ขอล็อกแนวนอนด้วย (Android ได้ iPhone ไม่รองรับ จึงพึ่งจอบอกให้หมุน) */
const Landscape = (() => {
  const touchy = () => matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 1;
  const el = document.createElement('div'); el.id = 'kh-rot'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-label', 'หมุนจอเป็นแนวนอน');
  el.innerHTML = `<div class="kr-card">
      <svg class="kr-ph" viewBox="0 0 120 120" aria-hidden="true"><g class="kr-dev"><rect x="38" y="14" width="44" height="80" rx="9" fill="#fff" stroke="#1f6fd0" stroke-width="6"/><rect x="45" y="24" width="30" height="56" rx="3" fill="#bfe3ff"/><circle cx="60" cy="87" r="3" fill="#1f6fd0"/></g>
        <path class="kr-arc" d="M96 70 A40 40 0 0 0 70 22" fill="none" stroke="#ff8a3d" stroke-width="7" stroke-linecap="round"/><path class="kr-arc" d="M62 14 L72 22 L62 31" fill="none" stroke="#ff8a3d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <b>หมุนจอเป็นแนวนอน</b><span>เกมนี้เล่นแบบจอนอนนะ</span>
      <button class="kb big kr-fs" type="button">เต็มจอแนวนอน</button></div>`;
  const lock = async () => { try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch (e) { } };
  const full = async () => { const d = document, r = d.documentElement; try { if (!d.fullscreenElement && (r.requestFullscreen || r.webkitRequestFullscreen)) await (r.requestFullscreen || r.webkitRequestFullscreen).call(r); } catch (e) { } await lock(); };
  let was = null;
  const check = () => {
    const port = touchy() && innerHeight > innerWidth * 1.05;
    if (port === was) return; was = port;
    document.documentElement.classList.toggle('kh-portrait', port);
    if (port) { try { Voice.stop(); } catch (e) { } }
  };
  const init = () => {
    document.body.appendChild(el); el.querySelector('.kr-fs').onclick = full;
    // ปุ่มเต็มจอแบบเดิมไม่มีในบางเบราว์เซอร์ (iPhone) ซ่อนปุ่มในจอหมุน
    if (!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) el.querySelector('.kr-fs').hidden = true;
    addEventListener('resize', check); addEventListener('orientationchange', () => setTimeout(check, 120));
    if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', () => setTimeout(check, 120));
    document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement) lock(); });
    check();
  };
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
  return { check, lock, full, isPortrait: () => !!was };
})();

/* ---- 99-main.js ---- */
/* ===== บูตเกม ===== */
(async function main() {
  const fill = document.getElementById('boot-fill'), msg = document.getElementById('boot-msg');
  const setP = (p, m) => { fill.style.width = Math.round(p * 100) + '%'; if (m) msg.textContent = m; };
  try {
    Engine.init(document.getElementById('gl'));
    Engine.loops.add((dt) => { Mats.time.value += dt; });
    setP(0.08, 'กำลังเตรียมห้องเรียน');
    await Models.load('assets/', p => setP(0.08 + p * 0.8));
    setP(0.92, 'กำลังจัดฉาก');
    Sfx.ambient && Sfx.ambient(true);
    await KApp.home();
    setP(1, 'พร้อมแล้ว');
    setTimeout(() => document.getElementById('boot').classList.add('out'), 250);
  } catch (e) {
    console.error(e);
    msg.textContent = 'เปิดเกมไม่สำเร็จ: ' + (e && e.message ? e.message : e) + ' ลองโหลดหน้าใหม่อีกครั้ง';
  }
})();
