// ข้อมูลสรุป 7 หมวดหมู่สำหรับหน้า index.html
const moduleData = {
    scenesizeup: {
        title: "01. Scene Size-Up (การประเมินสถานการณ์และสถานที่เกิดเหตุ)",
        content: `
            <p style="background: #fee2e2; color: #991b1b; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>🚨 กฎเหล็ก:</strong> "ความปลอดภัยของผู้ปฏิบัติการต้องมาก่อนเสมอ" ประเมินสถานการณ์ตลอดเวลา หากไม่ปลอดภัยห้ามเข้าพื้นที่เด็ดขาด และให้สวมใส่อุปกรณ์ป้องกันตนเองก่อนลงจากรถทุกครั้ง
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. การใช้อุปกรณ์ป้องกันตนเอง (BSI : Body Substance Isolation)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>Standard Precaution:</strong> ป้องกันการสัมผัสเลือด (HBV, HCV, HIV) สารคัดหลั่งทุกชนิด และเชื้อทางเดินหายใจ (TB, COVID-19) ด้วยถุงมือ หน้ากากอนามัย/N95 แว่นตา/Face Shield และชุดกาวน์</li>
                <li><strong>อุปกรณ์เฉพาะทาง:</strong> สวมเสื้อสะท้อนแสงและหมวกนิรภัยในอุบัติเหตุจราจร/ที่สูง เสื้อเกราะกันกระสุนในเหตุความรุนแรง หรือชุดป้องกันสารเคมี <strong>Level A, B, C, D</strong> ตามระดับความอันตราย</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. การประเมินความปลอดภัยสถานที่เกิดเหตุ (Scene Safety)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ระยะการจอดรถพยาบาล:</strong>
                    <br>&bull; <strong>ไม่มีอันตรายชัดเจน:</strong> จอดห่างขั้นต่ำ <strong>15 เมตร</strong>
                    <br>&bull; <strong>มีน้ำมันรั่วไหล:</strong> จอดห่างขั้นต่ำ <strong>30 เมตร</strong>
                    <br>&bull; <strong>วัตถุอันตราย (HazMat):</strong> เปิดคู่มือ <strong>ERG</strong> (อ่านเลข Hazard ID ด้านบน / UN Number ด้านล่าง) หากไม่ทราบชนิดสารให้จอดห่างอย่างน้อย <strong>600 เมตร</strong> (เหนือลม)
                </li>
                <li><strong>การจัดวางรถและจราจร:</strong> ถึงก่อนให้ <em>จอดหลังจุดเกิดเหตุ</em> (เฉียงกันชนรถที่วิ่งมา) / ถึงหลังทีมกู้ภัยให้ <em>จอดหน้าจุดเกิดเหตุ</em> และตั้งกรวยกั้นระยะห่าง <strong>3 เท่าของความเร็วถนน</strong></li>
                <li><strong>เหตุอาชญากรรม/จลาจล:</strong> รอตำรวจควบคุมพื้นที่ให้สงบก่อนเข้าช่วยเหลือ และระวังการทำลายหลักฐานในที่เกิดเหตุ</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. กลไกการบาดเจ็บ (MOI) และลักษณะการเจ็บป่วย (NOI)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>เกณฑ์กลไกการบาดเจ็บรุนแรง (Severe MOI):</strong>
                    <br>&bull; <strong>ตกจากที่สูง:</strong> ผู้ใหญ่ &gt; 20 ฟุต (6.1 ม. / ~ตึก 2 ชั้น) | เด็ก &gt; 10 ฟุต (หรือ 2–3 เท่าของส่วนสูง)
                    <br>&bull; <strong>อุบัติเหตุจราจร:</strong> ตัวรถ/หลังคายุบ (Intrusion) &gt; 12 นิ้ว (30 ซม.) ฝั่งผู้โดยสาร หรือ &gt; 18 นิ้ว (50 ซม.) จุดอื่น, กระเด็นออกนอกรถ, มีผู้เสียชีวิตในห้องโดยสารเดียวกัน, รถจักรยานยนต์ล้มความเร็ว &gt; 32 กม./ชม. (20 ไมล์/ชม.) หรือคนเดินเท้าถูกรถชน
                </li>
                <li><strong>ลักษณะการเจ็บป่วย (NOI):</strong> ประเมินจากอาการนำที่ได้รับแจ้งและซักประวัติญาติ/พยาน เพื่อคาดการณ์ระบบอวัยวะที่ผิดปกติ</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. จำนวนผู้ป่วย &amp; 5. การขอแหล่งสนับสนุน (Number of Patients &amp; Resources)</h4>
            <ul style="padding-left: 20px;">
                <li><strong>Number of Patients:</strong> นับจำนวนผู้บาดเจ็บทั้งหมดเพื่อประเมินว่าเกินศักยภาพทีมและต้องเปิดใช้ <strong>แผนอุบัติเหตุหมู่ (MCI)</strong> หรือไม่</li>
                <li><strong>Additional Resources:</strong> ร้องขอทีมสนับสนุนล่วงหน้าทันทีที่ประเมินพบความเสี่ยง เช่น รถดับเพลิง ทีมกู้ภัยเครื่องตัดถ่าง ตำรวจ ทีมสารเคมี หรือชุดปฏิบัติการฉุกเฉินระดับสูง (ALS)</li>
            </ul>
        `
    },
    survey: {
        title: "02. Primary & Secondary Survey (การประเมินผู้บาดเจ็บ)",
        content: `
            <p style="background: #fee2e2; color: #991b1b; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>⏱️ Platinum 10 Minutes:</strong> ดูแลและแก้ไขภาวะวิกฤต ณ จุดเกิดเหตุไม่เกิน 10 นาที แล้วรีบนำส่ง รพ. หรือนัดพบทีม ALS (Rendezvous)
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Primary Survey (ประเมินและแก้ไขภาวะคุกคามชีวิตทันที)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>แยกประเภทผู้ป่วย:</strong>
                    <br>&bull; <strong style="color: #dc2626;">Trauma (บาดเจ็บ):</strong> ประคอง <strong>C-Spine (Manual in-line)</strong> ทันที &rarr; ประเมิน <strong>G-R-X-A-B-C</strong> (ในเคสวิกฤตให้ประเมินถึง C แล้วรีบใส่ Collar / Move ขึ้นรถก่อนทำ D-E)
                    <br>&bull; <strong style="color: #1d4ed8;">Non-Trauma (เจ็บป่วยทั่วไป):</strong> ประเมิน <strong>G-R-A-B-C-D-E</strong>
                </li>
                <li><strong>G - General Impression:</strong> ภาพรวม ท่าทาง สีผิว การหายใจ บาดแผลที่เห็นชัด</li>
                <li><strong>R - Responsiveness:</strong> ระดับความรู้สึกตัว <strong>AVPU</strong> (ถ้า <strong>U</strong> ให้เช็กชีพจรทันที)</li>
                <li><strong>X - Exsanguinating Hemorrhage:</strong> ห้ามเลือดรุนแรง (Active/Arterial bleeding) ด้วย Direct Pressure, Pressure Dressing หรือ Tourniquet (เหนือแผล 5–10 ซม. ห้ามทับข้อต่อ และจดเวลา)</li>
                <li><strong>A - Airway + C-Spine:</strong> เปิดทางเดินหายใจ (Jaw Thrust ในเคส Trauma) ดูดเสมหะ ใส่ OPA/NPA (ห้ามใส่ NPA หากสงสัยฐานกะโหลกแตก)</li>
                <li><strong>B - Breathing:</strong> ดู-คลำ-เคาะ-ฟัง ประเมินหลอดลมเอียง/เส้นเลือดคอโป่ง (เช่น Tension Pneumothorax, Open Chest Wound ปิดแผล 3 ด้าน) ให้ O<sub>2</sub> Mask with Bag (Trauma keep SpO<sub>2</sub> &gt; 94%)</li>
                <li><strong>C - Circulation:</strong> เช็กชีพจร 2 ข้าง, Capillary Refill (&lt; 2 วิ), ภาวะช็อก (ซีด เหงื่อแตก ตัวเย็น) ตรวจหาเลือดออกภายใน (อก ท้อง เชิงกราน — สงสัย Open book pelvic fracture ให้รัด Pelvic Binder)</li>
                <li><strong>D - Disability:</strong> ประเมิน <strong>GCS (E4 V5 M6)</strong>, ขนาดรูม่านตา (Pupils) และเจาะระดับน้ำตาลในเลือด (DTX)</li>
                <li><strong>E - Exposure / Environment:</strong> เปิดเสื้อผ้าตรวจหาบาดแผลซ่อนเร้นและป้องกันภาวะตัวเย็นเกิน</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. Secondary Survey & การส่งต่อข้อมูล</h4>
            <ul style="padding-left: 20px;">
                <li><strong>Reassessment:</strong> ประเมินซ้ำตามลำดับ <strong>X-A-B-C-D-E</strong> (หรือ A-B-C-D-E)</li>
                <li><strong>Head-to-Toe (DCAP-BTLS):</strong> ตรวจตั้งแต่ศีรษะจรดเท้า (ผิดรูป, ฟกช้ำ, ถลอก, ทะลุ/เสียบคา, ไฟไหม้, กดเจ็บ, ฉีกขาด, บวม)</li>
                <li><strong>Vital Signs:</strong> วัดสัญญาณชีพซ้ำเป็นระยะ (Ongoing Assessment)</li>
                <li><strong>ซักประวัติ:</strong> ใช้หลัก <strong>SAMPLE</strong> และประเมินอาการปวดด้วย <strong>OPQRST</strong></li>
                <li><strong>รายงานส่งต่อศูนย์สั่งการ / รพ. (M-I-S-T):</strong>
                    <br>&bull; <strong>M</strong>echanism of injury (กลไกการบาดเจ็บ)
                    <br>&bull; <strong>I</strong>njury (การบาดเจ็บที่พบ XABC)
                    <br>&bull; <strong>S</strong>igns &amp; Symptoms (อาการและสัญญาณชีพ)
                    <br>&bull; <strong>T</strong>reatment (การรักษา/หัตถการที่ให้ไปแล้ว)
                </li>
            </ul>
        `
    },
    bls: {
        title: "01. BLS & Airway (การช่วยชีวิตขั้นพื้นฐานและการเปิดทางเดินหายใจ)",
        content: `
            <p style="background: #fee2e2; color: #991b1b; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>⏱️ เวลาทอง 4 นาที:</strong> เมื่อหัวใจหยุดเต้นเฉียบพลัน เซลล์สมองจะเริ่มตายภายใน 4 นาที และ <strong>โอกาสรอดชีวิตจะลดลง 7–10% ทุกนาที</strong> (ผู้ใหญ่เน้น <em>Phone First</em> ขอ AED ทันที / เด็กเน้น <em>CPR First</em> ทำ 5 รอบก่อนโทร)[cite: 196, 197, 207]
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. ขั้นตอนการทำ CPR (C - A - B) ตามแนวทาง AHA 2020</h4>
            <ol style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ประเมินความปลอดภัย (Scene Safety) &amp; ปลุกเรียก:</strong> ตรวจสอบสถานที่ให้ปลอดภัย ตบไหล่ทั้งสองข้างเรียกเสียงดัง และประเมินการหายใจ <strong>ไม่เกิน 10 วินาที</strong> (ดูการขยับหน้าอก/หน้าท้อง หากไม่หายใจหรือหายใจเฮือก ให้ถือว่าหัวใจหยุดเต้น)</li>
                <li><strong>ขอความช่วยเหลือ:</strong> โทร <strong>1669</strong> (หรือแอป ThaiEMS1669 / AED กระตุกหัวใจ) แจ้งพิกัด สภาพผู้ป่วย และระบุให้คนใกล้เคียงไปนำเครื่อง <strong>AED</strong> มาทันที</li>
                <li><strong>กดหน้าอก (Compressions) 30 ครั้ง สลับเป่าปาก (Breathing) 2 ครั้ง:</strong>
                    <br>&bull; <em>ตำแหน่ง:</em> กึ่งกลางท่อนล่างของกระดูกหน้าอก (Mid of Lower Sternum) แขนตั้งฉาก 90&deg; ไม่งอศอก ปล่อยหน้าอกคืนตัวสุด (Full Recoil) และรบกวนการกดให้น้อยที่สุด (&lt; 10 วินาที)
                    <br>&bull; <em>อัตราเร็ว:</em> <strong>100–120 ครั้ง/นาที</strong> เท่ากันทุกช่วงวัย เปลี่ยนคนกดทุก 2 นาที (5 รอบ) เพื่อป้องกันความเหนื่อยล้า[cite: 190, 193, 194, 210, 211, 220]
                </li>
            </ol>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. ตารางเปรียบเทียบการทำ CPR แยกตามช่วงวัย</h4>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 0.9rem;">
                <thead>
                    <tr style="background: #f1f5f9; text-align: left;">
                        <th style="padding: 6px 8px; border: 1px solid #cbd5e1;">หัวข้อ</th>
                        <th style="padding: 6px 8px; border: 1px solid #cbd5e1;">ผู้ใหญ่ (Adult)</th>
                        <th style="padding: 6px 8px; border: 1px solid #cbd5e1;">เด็กโต (1–8 ปี)</th>
                        <th style="padding: 6px 8px; border: 1px solid #cbd5e1;">เด็กทารก (&lt; 1 ปี)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;"><strong>การวางมือ</strong></td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">2 มือประสาน (ใช้ส้นมือ)</td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">ส้นมือ 1 หรือ 2 ข้าง</td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">2 นิ้ว (ต่ำกว่าเส้นราวนม 1 นิ้วมือ)</td>
                    </tr>
                    <tr>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;"><strong>ความลึก</strong></td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">5–6 ซม. (2.0–2.4 นิ้ว)</td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">ประมาณ 5 ซม. (1/3 ของอก)</td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">ประมาณ 4 ซม. (1.5 นิ้ว / 1/3 ของอก)</td>
                    </tr>
                    <tr>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;"><strong>การเป่าปาก</strong></td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">บีบจมูก ครอบปาก</td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">บีบจมูก ครอบปาก</td>
                        <td style="padding: 6px 8px; border: 1px solid #cbd5e1;">ครอบทั้งปากและจมูกทารก[cite: 231, 239, 240, 246]</td>
                    </tr>
                </tbody>
            </table>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การเปิดทางเดินหายใจ (Airway) &amp; ทางเดินหายใจอุดกั้น (Choking)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>การเปิดทางเดินหายใจ:</strong> กรณีทั่วไปใช้ <strong>Head Tilt–Chin Lift</strong> (กดหน้าผากเชยคาง) / กรณีสงสัยบาดเจ็บกระดูกสันหลังส่วนคอ (Trauma) ให้ใช้ <strong>Jaw Thrust</strong> (ยกขากรรไกรล่างโดยไม่แหงนคอ) เป่าปากหรือบีบหน้ากาก Pocket Mask / BVM (เทคนิค C-E Grip) 2 ครั้ง ครั้งละ 1 วินาที ให้เห็นหน้าอกยกขึ้น[cite: 224, 226, 228]</li>
                <li><strong>Choking ผู้ใหญ่และเด็กโต (ยังมีสติ):</strong> ยืนหรือคุกเข่าด้านหลัง กำปั้นวางเหนือสะดือใต้ลิ้นปี่ ทำ <strong>Heimlich Maneuver (รัดกระตุกเข้าและเฉียงขึ้น)</strong> ต่อเนื่อง 5 ครั้งจนสิ่งแปลกปลอมหลุด (หากหมดสติ ให้ประคองนอนลงและเริ่มทำ CPR ทันที)</li>
                <li><strong>Choking เด็กทารก &lt; 1 ปี (ยังมีสติ):</strong> วางคว่ำบนท่อนแขนให้ศีรษะต่ำ ใช้ส้นมือตบกลางสะบัก <strong>5 ครั้ง (Back Slaps)</strong> สลับกับพลิกหงายศีรษะต่ำใช้ 2 นิ้วกดกลางหน้าอก <strong>5 ครั้ง (Chest Thrusts)</strong>[cite: 268, 269]</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. การใช้เครื่อง AED และประเภทคลื่นไฟฟ้าหัวใจ</h4>
            <ul style="padding-left: 20px;">
                <li><strong>4 ขั้นตอนใช้ AED:</strong> 1. <strong>เปิดเครื่อง</strong> &rarr; 2. <strong>ติดแผ่นนำไฟฟ้า</strong> (ใต้ไหปลาร้าขวา และชายโครง/ใต้ราวนมซ้าย *เช็ดหน้าอกให้แห้ง หากมีเครื่องกระตุ้นหัวใจ/ICD ฝังอยู่ ให้ติดห่างอย่างน้อย 1 นิ้ว หรือ 2.5 ซม.*) &rarr; 3. <strong>วิเคราะห์คลื่นหัวใจ</strong> (ห้ามแตะตัวผู้ป่วย) &rarr; 4. <strong>กดปุ่ม SHOCK</strong> (ตะโกน <em>"ผมถอย คุณถอย ทุกคนถอย"</em>) แล้วทำ CPR ต่อทันที[cite: 255, 256, 262, 265]</li>
                <li><strong style="color: #dc2626;">คลื่นไฟฟ้าที่ต้องช็อก (Shockable Rhythms):</strong> <strong>VF</strong> (Ventricular Fibrillation) และ <strong>Pulseless VT</strong> (Ventricular Tachycardia แบบไม่มีชีพจร) &mdash; <em>เครื่อง AED จะสั่งให้กดปุ่ม SHOCK</em>[cite: 207, 256]</li>
                <li><strong style="color: #475569;">คลื่นไฟฟ้าที่ไม่ต้องช็อก (Non-Shockable Rhythms):</strong> <strong>Asystole</strong> (หัวใจหยุดนิ่งเส้นตรง) และ <strong>PEA</strong> (Pulseless Electrical Activity) &mdash; <em>เครื่อง AED จะแจ้งว่า "ไม่แนะนำให้ช็อก" ให้กดหน้าอก CPR ต่อทันที</em>[cite: 207, 256]</li>
                <li><strong>สัญญาณชีพกลับคืน (ROSC) / การหยุดช่วย:</strong> ผู้ป่วยเริ่มหายใจเอง ขยับตัว ไอ กลืน &rarr; ให้หยุดกดหน้าอกและจัดท่า <strong>นอนตะแคงกึ่งคว่ำ (Recovery Position)</strong> (หยุดทำ CPR เมื่อผู้ป่วยฟื้น, ทีมกู้ชีพรับช่วงต่อ, แพทย์สั่งยุติ หรือผู้ช่วยเหลือหมดแรงจนทำต่อไม่ไหว)[cite: 267]</li>
            </ul>
        `
    },
    trauma: {
        title: "04. Trauma & Moving (การยกและเคลื่อนย้ายผู้ป่วย)",
        content: `
            <p style="background: #fef3c7; color: #92400e; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>🛡️ หลักความปลอดภัย 3 Ps:</strong> 1. <strong>P</strong>atient (ผู้ป่วย) &bull; 2. <strong>P</strong>ersonnel (ผู้ปฏิบัติงาน) &bull; 3. <strong>P</strong>eople &amp; Public (ประชาชน) &mdash; <em>"เคลื่อนย้ายอุปกรณ์ ดีกว่าเคลื่อนย้ายตัวผู้ป่วยโดยตรง"</em>
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. หลักการยกและกลศาสตร์ร่างกาย (Body Mechanics)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>6 หัวใจการยก:</strong> <strong>บอกเล่าแผนการ</strong> (มีผู้สั่งการ 1 คน) &bull; <strong>ประมาณกำลัง</strong> &bull; <strong>ห้ามทำหลังงอ</strong> &bull; <strong>ย่อเข่า-หนีบขา</strong> (ใช้กล้ามเนื้อขา ไม่ใช้หลัง) &bull; <strong>จัดท่าสมดุล</strong> (ให้น้ำหนักชิดลำตัว ฐานรองรับกว้าง) &bull; <strong>ละมุนละม่อม</strong></li>
                <li><strong>การจัดท่าผู้ป่วย:</strong> ไขว้มือผู้บาดเจ็บไว้ที่ลำตัว (ห้ามดึงข้อไหล่) และลดแรงเสียดทานด้วยแผ่นเลื่อนตัว (Sliding board / Patslide) หรือผ้ารอง</li>
                <li><strong>ข้อห้ามสำคัญ:</strong> ห้ามเคลื่อนย้ายโดยไม่จำเป็น โดยเฉพาะกรณีสงสัยบาดเจ็บที่คอหรือกระดูกสันหลัง <strong>ต้องยึดตรึง (Immobilization) ให้เรียบร้อยก่อนเสมอ</strong> (ยกเว้นจุดเกิดเหตุไม่ปลอดภัย)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. ประเภทและวิธีการเคลื่อนย้าย</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong style="color: #dc2626;">1) แบบฉุกเฉิน (Emergency Moves):</strong> ใช้เมื่อจุดเกิดเหตุไม่ปลอดภัย (ไฟไหม้/ระเบิด/สารพิษ) หรือมีภาวะคุกคามชีวิตทันที
                    <br>&bull; <em>การลาก (Drags):</em> <strong>Clothes Drag</strong> (จับเสื้อหลังคอ ประคองศีรษะ-คอด้วยแขน ใช้ได้เมื่อสงสัยบาดเจ็บคอ), <strong>Blanket Drag</strong> (ใช้ผ้าห่มรองบนพื้นขรุขระ), <strong>Ankle Drag</strong> (ดึงข้อเท้าแนวตรง <u>ห้ามใช้</u>หากบาดเจ็บศีรษะ/คอ), <strong>Firefighter's Carry</strong> (อุ้มพาดบ่า <u>ห้ามใช้</u>หากบาดเจ็บกระดูกสันหลัง)
                </li>
                <li><strong style="color: #d97706;">2) แบบเร่งด่วน (Urgency Moves):</strong> ผู้ป่วยอาการรุนแรง ต้องรีบนำออกมาเพื่อรักษาแต่มีสิ่งกีดขวาง ต้องใช้อุปกรณ์ประคองกระดูกสันหลังร่วมด้วย เช่น <strong>Rapid Extrication</strong> ลงบน Long Spinal Board หรือ Two-Man Arms Carry</li>
                <li><strong style="color: #15803d;">3) แบบไม่เร่งด่วน (Non-Emergency Moves):</strong> สัญญาณชีพคงที่ สถานการณ์ปลอดภัย ให้ปฐมพยาบาล (ดาม/ห้ามเลือด) ก่อนเคลื่อนย้าย
                    <br>&bull; <em>ไม่ใช้อุปกรณ์:</em> ประคองเดิน (Walking Assist), อุ้ม 1 คน, เปลมือไขว้กัน (2 คน), อุ้มหน้า-หลัง, อุ้ม 3 คนเรียงกัน (สงสัยบาดเจ็บสันหลัง), อุ้ม 3 คนสลับกัน (ผู้ป่วยน้ำหนักมาก)
                    <br>&bull; <em>ใช้อุปกรณ์:</em> <strong>Logroll</strong> 4 คนขึ้น Long Spinal Board, <strong>Scoop Stretcher</strong> (เหมาะกับ Non-trauma หรือสงสัยกระดูกเชิงกรานหัก เพราะไม่ต้องพลิกตัว), <strong>KED</strong> (ดามหลังขณะนั่งในรถ), <strong>Stair Chair</strong> (ลงบันได ต้องมี Spotter นำทางเสมอ)
                </li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การถอดหมวกนิรภัย (Full Face Helmet Removal - ใช้ 2 คน)</h4>
            <ol style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>คนที่ 1:</strong> ประคองหมวก-ศีรษะ-คอ ท่า Neutral (Manual in-line) วางศอกบนพื้น ยังไม่ต้องเรียกผู้ป่วย</li>
                <li><strong>คนที่ 2:</strong> เปิดหน้ากาก ประเมินทางเดินหายใจ แจ้งผู้ป่วย ถอดแว่นตา และปลด/ตัดสายรัดคาง</li>
                <li><strong>คนที่ 2:</strong> ย้ายมือมาประคองท้ายทอย (Neck grip ศอกวางพื้น) และจับมุมคาง (Chin grip) ส่งสัญญาณให้คนที่ 1</li>
                <li><strong>คนที่ 1:</strong> ถ่างขอบหมวกออกด้านข้างให้พ้นหู โยกหมวกไปด้านหลังเล็กน้อยแล้วดึงออกแนวตรงให้พ้นจมูกและคาง</li>
                <li><strong>คนที่ 1:</strong> กลับมาประคองศีรษะท่า Head grip / Manual in-line ค่อยๆ วางศีรษะลงพื้น (หากคอเกร็งให้ใช้ผ้ารองหนุนให้ได้แนว Neutral)</li>
            </ol>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. ขั้นตอนการใส่ KED (Kendrick Extrication Device)</h4>
            <ol style="padding-left: 20px;">
                <li><strong>ประเมินและตรึงศีรษะ (Manual In-Line Stabilization):</strong> ผู้ช่วยเหลือคนที่ 1 ประคองศีรษะและลำคอให้อยู่ในแนวตรง (Neutral position) ตลอดเวลา และตรวจประเมิน PMS/CSM ของแขนและขาทั้งสองข้างก่อนเริ่มหัตถการ</li>
                <li><strong>ใส่เฝือกดามคอ (Cervical Collar):</strong> วัดขนาดและใส่เฝือกดามคอชนิดแข็งให้กระชับพอดี โดยผู้ช่วยเหลือคนที่ 1 ยังคงประคองศีรษะไว้ไม่ปล่อย</li>
                <li><strong>สอดอุปกรณ์ KED เข้าด้านหลัง:</strong> โน้มตัวผู้บาดเจ็บไปด้านหน้าเล็กน้อยอย่างระมัดระวัง (ให้ศีรษะ คอ และลำตัวเคลื่อนไปพร้อมกันเป็นแนวเดียว) สอดแผ่น KED เข้าด้านหลังให้กึ่งกลางอุปกรณ์ตรงแนวกระดูกสันหลัง และปรับปีกด้านข้างโอบใต้รักแร้แนบชิดลำตัว</li>
                <li><strong>รัดสายรัดตามลำดับสูตรจำ <em>"My Baby Looks Hot Tonight"</em>:</strong>
                    <ul style="margin-top: 4px; margin-bottom: 4px;">
                        <li><strong style="color: #ca8a04;">M – Middle (กลาง):</strong> รัดสายรัดหน้าอกเส้นกลาง (สีเหลือง) ให้กระชับบริเวณหน้าอกส่วนกลาง</li>
                        <li><strong style="color: #dc2626;">B – Bottom (ล่าง):</strong> รัดสายรัดหน้าอกเส้นล่าง (สีแดง) บริเวณชายโครงหรือหน้าท้องส่วนบน</li>
                        <li><strong>L – Legs (ขา):</strong> สอดสายรัดขาทั้ง 2 เส้น (สีดำ) ลอดใต้ต้นขาและก้น (ระวังอย่าให้กดทับอวัยวะเพศ) แล้วล็อกดึงให้กระชับเพื่อไม่ให้ตัวไหลลง</li>
                        <li><strong style="color: #0284c7;">H – Head (ศีรษะ):</strong> สอดแผ่นรองศีรษะ (Neck Pad) บริเวณช่องว่างระหว่างท้ายทอยกับแผ่น KED พับปีกส่วนศีรษะเข้ามาแนบข้างศีรษะ แล้วรัดสายรัดหน้าผากและสายรัดคาง (พาดทับบนตัว Cervical Collar ไม่รัดใต้คางจนอ้าปากไม่ได้)</li>
                        <li><strong style="color: #16a34a;">T – Top (บน):</strong> รัดสายรัดหน้าอกเส้นบน (สีเขียว) บริเวณหน้าอกส่วนบนเป็นลำดับสุดท้าย ปรับความตึงให้พอดีเพื่อไม่ให้รบกวนการขยายตัวของทรวงอกและการหายใจ</li>
                    </ul>
                </li>
                <li><strong>ตรวจสอบซ้ำก่อนเคลื่อนย้าย (Reassessment):</strong> ตรวจความแน่นของสายรัดทุกเส้นอีกครั้ง และตรวจประเมิน PMS/CSM ซ้ำหลังใส่อุปกรณ์เสร็จ ก่อนยกเคลื่อนย้ายผู้บาดเจ็บลงบนกระดานรองหลังยาว (Long Spinal Board)</li>
            </ol>
        `
    },
    env: {
        title: "05. Env & Hazmat (ภาวะฉุกเฉินจากสิ่งแวดล้อมและวัตถุอันตราย)",
        content: `
            <p style="background: #fef2f2; color: #991b1b; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>☢️ กฎเหล็ก HazMat:</strong> <strong>"ห้ามเข้าพื้นที่ปนเปื้อนโดยไม่มีชุดป้องกัน (PPE)"</strong> ประเมินสถานการณ์จากระยะไกล เหนือลม และที่สูงกว่าเสมอ <em>(Upwind, Uphill, Upstream)</em>
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. ภาวะฉุกเฉินจากอุณหภูมิ (Heat &amp; Cold Emergencies)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong style="color: #dc2626;">โรคลมแดด (Heat Stroke):</strong> ภาวะวิกฤต อุณหภูมิกายสูง (&gt; 40&deg;C) <strong>ซึม สับสน ชัก หรือหมดสติ</strong> ผิวหนังร้อนแดง (อาจแห้งหรือชื้นเหงื่อ)
                    <br>&bull; <em>การดูแล:</em> รีบลดอุณหภูมิทันที (Rapid Cooling) เช่น เช็ดตัวด้วยน้ำเย็น/น้ำแข็งประคบตามซอกคอ รักแร้ ขาหนีบ เปิดพัดลมระบายอากาศ และรีบนำส่ง รพ. (ห้ามให้ยาลดไข้)
                </li>
                <li><strong style="color: #d97706;">เพลียแดด (Heat Exhaustion):</strong> เหงื่อออกมาก อ่อนเพลีย เวียนศีรษะ คลื่นไส้ ตัวเย็นชื้น <strong>แต่ยังมีสติสัมปชัญญะดี</strong> &rarr; ย้ายเข้าที่ร่ม คลายเสื้อผ้า นอนยกขาสูง จิบน้ำเกลือแร่</li>
                <li><strong style="color: #0284c7;">ภาวะตัวเย็นเกิน (Hypothermia):</strong> อุณหภูมิกายต่ำ (&lt; 35&deg;C) หนาวสั่น พูดอ้อแอ้ เคลื่อนไหวช้า &rarr; ถอดเสื้อผ้าที่เปียกออก ห่มผ้าให้ความอบอุ่นอย่างค่อยเป็นค่อยไป (หลีกเลี่ยงการนวดถูแรงๆ เพราะอาจกระตุ้นหัวใจเต้นผิดจังหวะ)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. สัตว์มีพิษ จมน้ำ และไฟฟ้าดูด</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>งูกัด (Snakebite):</strong> ล้างแผลด้วยน้ำสะอาด <strong>ดามอวัยวะที่ถูกกัดให้นิ่งและอยู่ระดับต่ำกว่าหัวใจ</strong> (Pressure Immobilization) จดจำลักษณะงู รีบส่ง รพ. <em>(<u>ห้าม</u>ขันชะเนาะ <u>ห้าม</u>กรีดแผล <u>ห้าม</u>ดูดพิษ)</em></li>
                <li><strong>จมน้ำ (Drowning):</strong> ช่วยเหลือตามหลัก <strong>"ตะโกน โยน ยื่น"</strong> (ห้ามกระโดดลงไปช่วยหากไม่เชี่ยวชาญ) เมื่อนำขึ้นฝั่งหากไม่หายใจให้เน้น <strong>ช่วยหายใจ (Breathing) ร่วมกับการกดหน้าอก (CPR)</strong> ทันที <em>(ห้ามอุ้มพาดบ่ากระทุ้งเอาน้ำออก)</em></li>
                <li><strong>ไฟฟ้าดูด (Electrical Injury):</strong> <strong>ตัดแหล่งจ่ายไฟก่อนเข้าสัมผัสตัวผู้ป่วยเสมอ</strong> ระวังแผลไหม้ทางเข้า-ทางออก และภาวะหัวใจหยุดเต้น</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การจัดการวัตถุอันตราย (HazMat &amp; Decontamination)</h4>
            <ul style="padding-left: 20px;">
                <li><strong>การแบ่งเขตปฏิบัติการ (HazMat Zones):</strong>
                    <br>&bull; <strong style="color: #dc2626;">Hot Zone (เขตอันตราย):</strong> พื้นที่ปนเปื้อนสารเคมี เฉพาะทีมกู้ภัยที่สวมชุด PPE ระดับที่เหมาะสมเท่านั้น
                    <br>&bull; <strong style="color: #d97706;">Warm Zone (เขตลดการปนเปื้อน):</strong> จุดตั้งสถานีล้างตัว (Decontamination) เพื่อชะล้างสารเคมีก่อนส่งต่อ
                    <br>&bull; <strong style="color: #15803d;">Cold Zone (เขตปลอดภัย):</strong> จุดบัญชาการ คัดแยกผู้ป่วย (Triage) ปฐมพยาบาล และจอดรถพยาบาล
                </li>
                <li><strong>หลักการล้างตัว (Decontamination):</strong> ถอดเสื้อผ้าและเครื่องประดับที่ปนเปื้อนออกทันที (ช่วยลดสารพิษได้กว่า 80%) หากเป็นสารเคมีแห้งให้ปัดออกก่อน แล้วล้างด้วยน้ำสะอาดปริมาณมากต่อเนื่องอย่างน้อย 15–20 นาที</li>
            </ul>
        `
    },
    head_bone_spine: {
        title: "06. Head, Face, Bone & Spinal Injury (การบาดเจ็บศีรษะ ใบหน้า กระดูก และกระดูกสันหลัง)",
        content: `
            <p style="background: #fee2e2; color: #991b1b; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>🚨 หลักสำคัญ XABCDE:</strong> ควบคุมเลือดออกรุนแรง (<strong>X</strong>) และเปิดทางเดินหายใจด้วยวิธี <strong>Jaw Thrust</strong> (<strong>A</strong>) เสมอ ผู้บาดเจ็บที่ศีรษะและใบหน้าทุกราย <strong>ต้องสงสัยว่ามีการบาดเจ็บกระดูกสันหลังส่วนคอ (C-spine) ร่วมด้วยเสมอ</strong>
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. การบาดเจ็บที่ศีรษะและสมอง (TBI &amp; Skull Fracture)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ความรุนแรงตาม Glasgow Coma Scale (GCS = E4 + V5 + M6):</strong>
                    <br>&bull; <strong>Mild HI:</strong> 13–15 คะแนน | <strong>Moderate HI:</strong> 9–12 คะแนน | <strong>Severe HI:</strong> 3–8 คะแนน (<em>*ระวังท่าเกร็งผิดปกติ: M3 งอเข้า Decorticate / M2 เหยียดออก Decerebrate</em>)
                </li>
                <li><strong>สัญญาณฐานกะโหลกร้าว (Basilar Skull Fracture):</strong> ขอบตาคล้ำสองข้าง (<strong>Raccoon Eyes</strong>), รอยช้ำหลังใบหู (<strong>Battle Sign</strong>), น้ำไขสันหลังหรือเลือดไหลออกจากหู/จมูก (CSF Otorrhea / Rhinorrhea) &mdash; <em>ห้ามสั่งน้ำมูก ห้ามอุดรูหู/จมูก</em></li>
                <li><strong>ความดันในโพรงกะโหลกศีรษะสูง (IICP):</strong> ซึมลง รูม่านตาไม่เท่ากัน (Unequal pupils) อาเจียนพุ่ง ชัก และ <strong>Cushing's Triad</strong> (ความดันโลหิตสูง/Pulse pressure กว้าง, ชีพจรช้า, หายใจช้าผิดปกติ)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. การบาดเจ็บใบหน้า ตา และฟัน (Maxillofacial, Eye &amp; Dental)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ใบหน้า (Facial / Le Fort Fracture):</strong> ระวังเลือด ฟันหัก หรือฟันปลอมอุดกั้นทางเดินหายใจ หากมีวัตถุมีคมปักคาแก้มให้ค่อยๆ ดึงออกแล้วห้ามเลือด (หากดึงยากให้ตรึงวัตถุให้อยู่กับที่)</li>
                <li><strong>ดวงตา (Eye Injury):</strong> <u>ห้ามกด</u>ทับลูกตาเด็ดขาด หากมีวัตถุทิ่มคาลูกตา <strong>ห้ามดึงออก</strong> ให้ครอบป้องกันด้วยกระดาษรูปถ้วย/โคน หรือ <strong>Eye Shield</strong> ทั้งสองข้างเพื่อลดการกลอกตา</li>
                <li><strong>ฟันหลุดทั้งซี่ (Tooth Avulsion):</strong> จับที่ <strong>ตัวฟัน (Crown)</strong> <u>ห้ามจับหรือขัดถูรากฟัน</u> และรีบแช่ใน <strong>น้ำนมจืด</strong> (รองลงมาคือน้ำเกลือ NSS) เพื่อส่งทันตแพทย์ปลูกฟันกลับภายในเวลาที่กำหนด</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การบาดเจ็บกระดูกและข้อ (Fractures &amp; Splinting)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ปริมาณการเสียเลือดโดยเฉลี่ย:</strong> กระดูกเชิงกราน (Pelvis) <strong>1,500–3,000 cc</strong> &bull; ต้นขา (Femur) <strong>1,000 cc</strong> &bull; หน้าแข้ง/น่อง (Tibia/Fibula) <strong>500 cc</strong> &bull; ต้นแขน/ปลายแขน <strong>150–250 cc</strong></li>
                <li><strong>หลักการดาม (Splinting):</strong> ห้ามเลือดแผลเปิดก่อนดาม (<strong>ห้ามดันกระดูกที่โผล่กลับเข้าที่</strong>), รองอุปกรณ์ให้นุ่ม, ดามให้ <strong>คลุมข้อต่อเหนือและใต้จุดหัก</strong> และตรวจ <strong>CMS / PMS</strong> (ชีพจร การเคลื่อนไหว ความรู้สึก) ทั้ง <u>ก่อนและหลังดาม</u></li>
                <li><strong>กระดูกเชิงกรานหัก (Pelvic Fracture):</strong> ขาสั้นยาวไม่เท่ากันหรือแบะออกด้านนอก รัดตรึงด้วย <strong>Pelvic Binder</strong> (หรือผ้าพันหมุนไม้) บริเวณปุ่มกระดูกต้นขา <strong>Greater Trochanter</strong></li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. การบาดเจ็บกระดูกสันหลังและไขสันหลัง (Spinal Injury)</h4>
            <ul style="padding-left: 20px;">
                <li><strong>ภาวะช็อกของไขสันหลัง (Spinal / Neurogenic Shock):</strong> อ่อนแรงและชาต่ำกว่าระดับที่บาดเจ็บ รีเฟลกซ์หายไป ร่วมกับ <strong>ความดันโลหิตต่ำและหัวใจเต้นช้า (Bradycardia)</strong></li>
                <li><strong>กลุ่มอาการไขสันหลังบาดเจ็บบางส่วน (Incomplete Cord):</strong> <em>Central Cord</em> (แขนอ่อนแรงมากกว่าขา), <em>Anterior Cord</em> (อัมพาตและเสียความรู้สึกเจ็บ/ร้อนเย็น แต่ยังรับรู้แรงสัมผัส/สั่นสะเทือน), <em>Brown-Séquard</em> (อ่อนแรงซีกเดียว เสียความรู้สึกเจ็บ/ร้อนเย็นซีกตรงข้าม)</li>
                <li><strong>เกณฑ์คัดกรอง C-Spine (NEXUS):</strong> หากไม่มีครบ 5 ข้อ ถือว่าความเสี่ยงต่ำ &mdash; <strong>N</strong>euro deficit (ระบบประสาทผิดปกติ), <strong>E</strong>tOH (มึนเมา), e<strong>X</strong>treme distracting injury (บาดเจ็บอื่นรุนแรงจนกลบอาการ), <strong>U</strong>nable to give history (ซึม/ไม่รู้สึกตัว), <strong>S</strong>pinal tenderness (กดเจ็บแนวกลางกระดูกสันหลัง)</li>
            </ul>
        `
    },
    obgyne: {
        title: "07. OB-Gyne & Neonatal (สูติ-นรีเวช และการกู้ชีพทารก)",
        content: `
            <h4 style="color: #0f172a; margin-top: 5px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. การทำคลอดฉุกเฉินนอกโรงพยาบาล (BBA)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>แยกเจ็บครรภ์จริง:</strong> เจ็บสม่ำเสมอ ถี่ขึ้น (ทุก 3–5 นาที) รุนแรงขึ้น ยาแก้ปวดไม่ทุเลา ปากมดลูกเปิดขยาย</li>
                <li><strong>ยังไม่ถึงเวลาคลอด:</strong> จัดท่านอนตะแคงซ้าย หายใจช้าๆ อย่าเพิ่งเบ่ง รีบนำส่ง รพ. (หากศีรษะโผล่ให้ขอทีม ALS)</li>
                <li><strong>ขณะทำคลอด:</strong> หากศีรษะโผล่ในลักษณะที่สามารถทำคลอดฉุกเฉินได้ (เห็นศีรษะเด็กในลักษณะที่หัวออกมาเท่านั้นหากไม่เห็นหัวแต่เป็นส่วนอื่นแทนๆต้องทำการผ่าคลอดเท่านั้น) และมารดารู้สึกมีลมอยากเบ่งให้สวม PPE นอนหงายชันเข่า ให้เบ่งตามลมเบ่ง <em>ห้ามดันท้อง ห้ามดึงเด็ก</em> ประคองศีรษะ ดูดเสมหะโดยใช้ลูกสูบยางแดง <strong>ปากก่อนจมูก (M before N)</strong></li>
                <li><strong>หลังคลอด (ขอบเขต EMT-B):</strong> หนีบสายสะดือห่างตัวเด็ก ~10 ซม. <em>(ห้ามตัดสายสะดือ รอทีม ALS)</em> ขานเวลาคลอด แจ้งเพศ เช็ดตัวห่อผ้าให้ความอบอุ่น วางบนอกมารดา</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. การดูแลและกู้ชีพทารกแรกเกิด (NCPR & APGAR)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>APGAR Score (นาทีที่ 1, 5, 10):</strong> ประเมินสีผิว, ชีพจร, การตอบสนอง, ความตึงตัวกล้ามเนื้อ, การหายใจ (7–10 = ปกติ | &lt;7 = กระตุ้น/กู้ชีพ)</li>
                <li><strong>Initial Steps:</strong> จัดท่า Sniffing position ดูดปากก่อนจมูก เช็ดตัวให้แห้ง กระตุ้นโดยลูบหลังหรือตบฝ่าเท้า 3–4 ครั้ง ห่อตัวให้ความอบอุ่น</li>
                <li><strong>ช่วยหายใจ (PPV):</strong> ทำเมื่อไม่หายใจ/หายใจเฮือก หรือ HR &lt; 100 ครั้ง/นาที บีบอัตรา 40–60 ครั้ง/นาที (<em>"บีบ-2-3"</em>) ครอบปาก-จมูกไม่ทับตา ประเมินทุก 30 วินาที</li>
                <li><strong>กดหน้าอก:</strong> ทำเมื่อ HR &lt; 60 ครั้ง/นาที หลังช่วยหายใจแล้ว กด 2 นิ้วโป้ง (2-thumb) จังหวะ <em>"1 และ 2 และ 3 และ บีบ"</em> (90:30) เปิด $\text{O}_2$ 10–15 LPM</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. ภาวะแทรกซ้อนทางสูติ-นรีเวช</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>เลือดออกผิดปกติ / แท้ง / ท้องนอกมดลูก:</strong> เฝ้าระวังภาวะช็อก เก็บชิ้นเนื้อใส่ถุงส่ง รพ. (หากครรภ์ &gt;20 สัปดาห์ หรือยอดมดลูกเหนือสะดือ ให้<strong>นอนตะแคงซ้าย</strong>)</li>
                <li><strong>ครรภ์เป็นพิษ (Pre-eclampsia / Eclampsia):</strong> BP &ge; 140/90 mmHg ร่วมกับปวดหัว ตามัว จุกแน่นลิ้นปี่ หากชักให้กันกระแทก <em>ห้ามเอาของใส่ปาก</em> ตะแคงหน้า หลังชักนอนตะแคงซ้าย</li>
                <li><strong>CPR หญิงตั้งครรภ์:</strong> กด 30:2 ติด AED ตามปกติ และ<strong>โกยมดลูกไปทางซ้าย (LUD)</strong> ในครรภ์ &ge; 20 สัปดาห์ ช่วยมารดาก่อนเด็ก</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. ผู้ป่วยถูกคุกคามทางเพศ</h4>
            <ul style="padding-left: 20px;">
                <li>รักษาความเป็นส่วนตัว สวมถุงมือเก็บวัตถุพยาน ประเมินการบาดเจ็บและดูแลจิตใจ <strong>ห้ามผู้ป่วยล้างตัว ล้างอวัยวะเพศ ทวารหนัก หรือบ้วนปาก</strong> ก่อนพบแพทย์</li>
            </ul>
        `
    },
    ivmeds: {
        title: "08. IV & ยาในรถพยาบาล (ข้อมูลอ้างอิง EMT-B)",
        content: `
            <p style="color: #dc2626; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>*หมายเหตุ:</strong> หัตถการและการใช้ยาในรถพยาบาลต้องปฏิบัติตามขอบเขตกฎหมายและคำสั่งแพทย์อำนวยการ
            </p>
            
            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. ยาฉีดและสารน้ำ (IV Medications)</h4>
            <ul style="margin-bottom: 15px; padding-left: 20px;">
                <li><strong>Adrenaline:</strong> ภาวะหัวใจหยุดเต้น (CPR), หัวใจเต้นช้า (กรณี Atropine ไม่ได้ผล), ช็อกจากการทำงานของหัวใจล้มเหลว, หอบหืดรุนแรง และแพ้รุนแรง (Anaphylaxis)</li>
                <li><strong>Atropine:</strong> แก้ภาวะหัวใจเต้นช้า และพิษจากสารกลุ่ม Organophosphate ที่มีสารคัดหลั่งมาก</li>
                <li><strong>Adenosine:</strong> รักษาภาวะหัวใจเต้นเร็วผิดปกติชนิด SVT</li>
                <li><strong>Calcium gluconate 10%:</strong> แก้ภาวะแคลเซียมต่ำ และภาวะโพแทสเซียมในเลือดสูงที่มีผลต่อคลื่นไฟฟ้าหัวใจ</li>
                <li><strong>Cordarone (Amiodarone):</strong> ต้านหัวใจเต้นผิดจังหวะ (Refractory VF และ Recurrent unstable VT)</li>
                <li><strong>Magnesium Sulfate:</strong> หัวใจหยุดเต้นชนิด Torsade de pointes, แมกนีเซียมต่ำ, หัวใจเต้นผิดจังหวะจากพิษ Digitalis</li>
                <li><strong>Diazepam (Valium):</strong> ระงับอาการชัก, ใช้ก่อนใส่ท่อช่วยหายใจ และภาวะ Hyperventilation syndrome</li>
                <li><strong>Furosemide (Lasix®):</strong> ยาขับปัสสาวะ รักษาภาวะน้ำท่วมปอดและหัวใจล้มเหลว</li>
                <li><strong>50% Dextrose:</strong> แก้ภาวะน้ำตาลในเลือดต่ำ (เช่น ต่ำกว่า 80 mg%)</li>
                <li><strong>Naloxone:</strong> แก้ฤทธิ์ยาเสพติดกลุ่มฝิ่นหรือมอร์ฟีนเกินขนาด</li>
                <li><strong>Sodium Bicarbonate:</strong> แก้ภาวะเลือดเป็นกรดรุนแรง, หัวใจหยุดเต้นนานเกิน 10 นาที และโพแทสเซียมสูง</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. ยาพ่นและยาอมใต้ลิ้น (Inhaled & Sublingual)</h4>
            <ul style="margin-bottom: 15px; padding-left: 20px;">
                <li><strong>Inhalex (Inhalex® Forte):</strong> ยาพ่นขยายหลอดลม ลดหลอดลมหดเกร็งในหอบหืดกำเริบ, Anaphylaxis, น้ำท่วมปอด และ COPD</li>
                <li><strong>Ventolin (Salbutamol / Asmasal SDU):</strong> ยาพ่นขยายหลอดลม บรรเทาอาการหลอดลมตีบหรือหอบเหนื่อย</li>
                <li><strong>Pulmicort (Budesonide):</strong> ยาพ่นกลุ่มสเตียรอยด์ ลดการอักเสบของทางเดินหายใจ</li>
                <li><strong>ISODIL (อมใต้ลิ้น):</strong> บรรเทาอาการเจ็บหน้าอกที่สงสัยกล้ามเนื้อหัวใจขาดเลือด และความดันโลหิตสูงวิกฤต (1 เม็ด อมใต้ลิ้น ซ้ำได้ทุก 5 นาที สูงสุด 3 เม็ด)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. ยาทาน (Oral Medications)</h4>
            <ul style="padding-left: 20px;">
                <li><strong>ASA gr 5 (Aspirin 300 mg):</strong> สงสัยเส้นเลือดหัวใจอุดตัน เพื่อลดการเกาะตัวของเกร็ดเลือด (ให้เคี้ยวและกลืน 1 เม็ด พร้อมน้ำดื่ม)</li>
                <li><strong>Plavix (Clopidogrel 75 mg):</strong> ยาต้านการเกาะตัวของเกร็ดเลือด ในผู้ป่วยกล้ามเนื้อหัวใจขาดเลือด</li>
                <li><strong>Paracetamol:</strong> ยาลดไข้ บรรเทาอาการปวดเบื้องต้น</li>
            </ul>
        `
    },
    respiratory: {
        title: "09. Respiratory & Airway (ระบบทางเดินหายใจและการจัดการทางเดินหายใจ)",
        content: `
            <p style="background: #e0f2fe; color: #0369a1; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>🫁 หัวใจสำคัญของภาวะฉุกเฉิน:</strong> ทำให้ทางเดินหายใจโล่งไม่ถูกอุดกั้น และแลกเปลี่ยนก๊าซได้อย่างเพียงพอ &mdash; <em>"ประเมิน: AVPU &bull; SAMPLE &bull; OPQRST"</em>
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. กายวิภาคและการประเมินผู้ป่วยทางเดินหายใจ</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>โครงสร้างทางเดินหายใจ:</strong> <strong>ส่วนบน (Upper)</strong> จมูก, Pharynx, Larynx, Epiglottis (ปรับความชื้น/กรองสิ่งแปลกปลอม) &bull; <strong>ส่วนล่าง (Lower)</strong> Trachea, Bronchus, Alveolar และเนื้อปอด (แลกเปลี่ยน O<sub>2</sub> และ CO<sub>2</sub>)</li>
                <li><strong>สัญญาณอันตราย (Initial Assessment):</strong> นั่งก้มค้ำยัน (<strong>Tripod position</strong>), พูดเป็นประโยคยาวไม่ได้, ใช้กล้ามเนื้อช่วยหายใจ (ช่องซี่โครงบุ๋ม), เสียงผิดปกติ (Wheezing, Rhonchi, Stridor), เขียวคล้ำ (Cyanosis) หรือซึมสับสน</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. โรคและภาวะฉุกเฉินระบบทางเดินหายใจที่พบบ่อย</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong style="color: #0284c7;">1) โรคหอบหืด (Asthma):</strong> หลอดลมอักเสบเกร็งตัวและบวมชั่วคราว <em>(สัญญาณอันตราย: ชีพจร &gt; 110 ครั้ง/นาที, นอนราบไม่ได้, เขียวคล้ำ)</em>
                    <br>&bull; <em>การดูแล:</em> จัดท่านั่งศีรษะสูง/ฟุบโต๊ะ ให้ O<sub>2</sub> 3–5 LPM สอนเป่าปากออกช้าๆ พ่นยาขยายหลอดลม (Salbutamol / Berodual) <u>ไม่เกิน 3 ครั้ง/ชม.</u>
                </li>
                <li><strong style="color: #d97706;">2) ถุงลมอุดกั้นเรื้อรัง (COPD):</strong> อุดกั้นถาวร (Chronic bronchitis &amp; Emphysema / อกถังเบียร์ Barrel chest)
                    <br>&bull; <em>ข้อควรระวังสำคัญ:</em> ให้ O<sub>2</sub> Nasal cannula <strong>1–2 LPM (ห้ามเกิน 3 LPM)</strong> เพราะ O<sub>2</sub> สูงจะกดศูนย์ควบคุมการหายใจจนเกิด <strong>CO<sub>2</sub> narcosis</strong>
                </li>
                <li><strong style="color: #dc2626;">3) การบาดเจ็บทางทรวงอก (Chest Trauma):</strong> <strong>Pneumothorax</strong> (เจาะระบายลม Needle decompression), <strong>Open chest wound</strong> (ปิดแผลเทป 3 ด้าน / 3-sided dressing), <strong>Flail chest</strong> (อกรวน), Hemothorax, Cardiac tamponade</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การจัดการทางเดินหายใจ (Airway Management)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>สูตรประเมินความยาก:</strong> <strong>MOANS</strong> (บีบแอมบูยาก: Mask seal, Obese, Aged &gt;55, No teeth, Snores/Stiff) &bull; <strong>LEMON</strong> (ใส่ท่อยาก: Look, Evaluate 3-3-2, Mallampati I–IV, Obstruction, Neck mobility) &bull; <strong>SHORT</strong> (เจาะคอยาก)</li>
                <li><strong>การเปิดทางเดินหายใจ:</strong> <strong>Head tilt-chin lift</strong> (<u>ห้ามทำ</u>หากสงสัยบาดเจ็บคอ ให้ใช้ <strong>Jaw thrust</strong> แทน) ร่วมกับใส่ OPA / NPA และช่วยหายใจด้วย Bag-Mask</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. การใส่ท่อช่วยหายใจ (Tracheal Intubation)</h4>
            <ol style="padding-left: 20px;">
                <li><strong>จัดท่าและป้องกันสำลัก:</strong> จัดท่า <strong>Sniffing position</strong> (คนอ้วนหนุนไหล่และศีรษะ) กดกระดูกอ่อนไครคอยด์ (<strong>Sellick maneuver</strong>) แรง ~30 นิวตัน (~3 กก.)</li>
                <li><strong>เลือกขนาดท่อ (ETT Size):</strong> หญิง 7.0–8.0 mm &bull; ชาย 8.0–8.5 mm &bull; เด็ก &gt; 2 ปี ใช้สูตร <code>(อายุ/4) + 4 mm</code> (มี Cuff ลดลง 0.5)</li>
                <li><strong>ความลึกท่อ (Depth):</strong> ผู้ใหญ่ 20–22 cm (หรือ 3 เท่าของขนาดท่อ) &bull; เด็ก &gt; 2 ปี ใช้สูตร <code>(อายุ/2) + 12 cm</code></li>
                <li><strong>ยืนยันตำแหน่งท่อ:</strong> ทรวงอกขยับเท่ากัน 2 ข้าง, ฟังเสียงปอดเท่ากัน, <strong>End-tidal CO<sub>2</sub> &gt; 30</strong> ต่อเนื่อง 3–5 ครั้ง, มีไอน้ำในท่อ, คลำ Cuff ที่ Suprasternal notch</li>
            </ol>
        `
    },
    cardiovascular: {
        title: "010. Cardiovascular Emergencies (ระบบหัวใจและหลอดเลือด)",
        content: `
            <p style="background: #fee2e2; color: #991b1b; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>❤️ ระบบไหลเวียนและนำไฟฟ้า:</strong> เลือดดำ &rarr; บนขวา &rarr; ล่างขวา &rarr; ปอด &rarr; บนซ้าย &rarr; ล่างซ้าย &rarr; Aorta &mdash; <em>"ไฟฟ้าหัวใจ: SA node &rarr; Atrium &rarr; AV node &rarr; Ventricle"</em>
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. ภาวะช็อก (Shock - Hypoperfusion)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>อาการเด่น 4 อย่าง:</strong> ชีพจรเร็ว &gt; 100 ครั้ง/นาที และเบา &bull; ความดันโลหิตลดต่ำลง &bull; หน้าซีดหรือเขียว &bull; มือเท้าเย็น ผิวหนังเย็นชื้น</li>
                <li><strong>ระยะของภาวะช็อก:</strong> <strong>1) Compensated</strong> (ร่างกายปรับตัวได้ ความดันยังปกติ) &rarr; <strong>2) Decompensated</strong> (ปรับตัวไม่ไหว ปัสสาวะออกน้อย ซึมลง ความดันตก) &rarr; <strong>3) Irreversible</strong> (อวัยวะล้มเหลวถาวรและเสียชีวิต)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. โรคหลอดเลือดหัวใจตีบและกล้ามเนื้อหัวใจขาดเลือด (CAD &amp; Angina)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>อาการสำคัญ:</strong> เจ็บแน่นกลางอกเหมือนของหนักทับ ร้าวไปไหล่ซ้าย ท้องแขนซ้ายด้านใน กราม คอ หลัง หรือลิ้นปี่ นาน 2–3 นาที (ไม่เกิน 10–15 นาที) เป็นมากขึ้นเมื่อออกแรง ทุเลาเมื่อพัก</li>
                <li><strong>การดูแลและยา Nitroglycerine:</strong> จัดนั่ง/นอนศีรษะสูง พักนิ่งๆ ให้ O<sub>2</sub> และอม <strong>Nitroglycerine ใต้ลิ้น 1 เม็ด</strong> ซ้ำได้ทุก 3–5 นาที <strong>สูงสุดไม่เกิน 3 เม็ด</strong>
                    <br>&bull; <strong style="color: #dc2626;">ข้อห้ามให้ยา:</strong> ความดันตัวบน (Systolic) <u>&lt; 100 mmHg</u>, บาดเจ็บศีรษะ, ทารกและเด็ก, หรืออมครบ 3 เม็ดแล้ว
                </li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. ภาวะหัวใจล้มเหลวและวิกฤติความดันโลหิต</h4>
            <ul style="padding-left: 20px;">
                <li><strong style="color: #0284c7;">หัวใจด้านซ้ายวาย (Left HF):</strong> เลือดคั่งในปอดเกิด <strong>ปอดบวมน้ำเฉียบพลัน (Acute pulmonary edema)</strong> &mdash; นอนราบไม่ได้ (Orthopnea), ตื่นหอบกลางคืน (PND), ไอมีเสมหะเป็นฟองสีชมพู, ฟังปอดได้ยินเสียง <strong>Crepitation</strong> ชายปอด 2 ข้าง</li>
                <li><strong style="color: #d97706;">หัวใจด้านขวาวาย (Right HF):</strong> เลือดดำคั่งตามร่างกาย &mdash; <strong>เส้นเลือดดำที่คอโป่งพอง (Distended neck vein)</strong> แม้ยกศีรษะสูง 30–50&deg;, ขาบวมกดบุ๋ม, ตับโตกดเจ็บ, ท้องมาน (Ascites)
                    <br>&bull; <em>การดูแลหัวใจวาย:</em> จัดท่านั่งหนุนหมอนสูง (<strong>High Fowler's position</strong>) และให้ O<sub>2</sub> 2–4 LPM
                </li>
                <li><strong style="color: #dc2626;">ความดันโลหิตสูงวิกฤติ (Hypertensive Crisis):</strong> ความดันสูงเฉียบพลัน <strong>Systolic &gt; 180</strong> และ/หรือ <strong>Diastolic &gt; 120 mmHg</strong> เสี่ยงต่อสมองพิการ (Encephalopathy), เลือดออกในสมอง, ไตวาย หรือหัวใจซ้ายวาย ต้องรีบลดความดันตามแผนการรักษา</li>
            </ul>
        `
    },
    neonatal_cpr: {
        title: "11. Neonatal & Infant CPR (การช่วยกู้ชีพทารกแรกเกิดและเด็กเล็ก)",
        content: `
            <p style="background: #f3e8ff; color: #6b21a8; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>👶 หลักการสำคัญ (AHA):</strong> ทารกมักเกิดภาวะวิกฤตจากปัญหาการหายใจ จึงใช้ลำดับ <strong>A-B-C</strong> (ต่างจากผู้ใหญ่ที่ใช้ C-A-B) &mdash; <em>"ประเมินทุก 30 วินาที: การหายใจ &bull; อัตราการเต้นหัวใจ (HR) &bull; สีผิว/SpO<sub>2</sub>"</em>
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. ขั้นตอนเบื้องต้น (Initial Steps - 30 วินาทีแรก)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ประเมินแรกรับ 4 ข้อ:</strong> ครบกำหนดหรือไม่? &bull; น้ำคร่ำใสหรือไม่? &bull; หายใจเองหรือร้องดังหรือไม่? &bull; ความตึงตัวของกล้ามเนื้อ (Muscle tone) ดีหรือไม่?</li>
                <li><strong>การดูแลเบื้องต้น:</strong> <strong>ให้ความอบอุ่น</strong> (Radiant warmer / ตู้อบ) &rarr; <strong>จัดท่าศีรษะ</strong> คอแหงนเล็กน้อย (Sniffing position) &rarr; <strong>ดูดเสมหะ</strong> (หากไม่มีขี้เทาให้ดูด <u>ปากก่อนจมูก / M ก่อน N</u>) &rarr; <strong>เช็ดตัวให้แห้งและกระตุ้น</strong> (ตบ/ดีดฝ่าเท้า หรือลูบหลัง)</li>
                <li><strong>เกณฑ์เป้าหมาย SpO<sub>2</sub> หลังเกิด (จับที่มือขวา / Preductal):</strong> 1 นาที (60–65%) &bull; 2 นาที (65–70%) &bull; 3 นาที (70–75%) &bull; 4 นาที (75–80%) &bull; 5 นาที (80–85%) &bull; 10 นาที (85–95%)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. การช่วยหายใจด้วยแรงดันบวก (PPV - สำคัญที่สุด)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>ข้อบ่งชี้:</strong> หยุดหายใจ หายใจเฮือก หรือ <strong>HR &lt; 100 ครั้ง/นาที</strong> (ใช้ Self-inflating bag, Flow-inflating bag หรือ T-piece resuscitator)</li>
                <li><strong>อัตราการบีบช่วยหายใจ:</strong> <strong>40–60 ครั้ง/นาที</strong> (นับจังหวะ: <em>"บีบ... สอง... สาม... บีบ..."</em>)</li>
                <li><strong>แก้ไขเมื่อหน้าอกไม่กระเพื่อม (MR. SOPA):</strong> <strong>M</strong>ask adjustment (ปรับหน้ากากให้สนิท) &bull; <strong>R</strong>eposition airway (จัดท่าศีรษะใหม่) &bull; <strong>S</strong>uction mouth/nose (ดูดเสมหะ) &bull; <strong>O</strong>pen mouth (เปิดปากเล็กน้อย) &bull; <strong>P</strong>ressure increase (เพิ่มแรงบีบ) &bull; <strong>A</strong>irway alternation (พิจารณาใส่ท่อช่วยหายใจ)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การกดหน้าอกและการให้ยา (Chest Compression &amp; Medication)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong style="color: #dc2626;">ข้อบ่งชี้เริ่มกดหน้าอก:</strong> <strong>HR &lt; 60 ครั้ง/นาที</strong> หลังช่วยหายใจด้วยแรงดันบวกอย่างมีประสิทธิภาพแล้ว 30 วินาที</li>
                <li><strong>ตำแหน่งและวิธี:</strong> กดบริเวณ 1/3 ด้านล่างของกระดูกอก (ระหว่างราวนมกับลิ้นปี่) ลึก <strong>1/3 ของความหนาทรวงอก</strong> แนะนำวิธีโอบอกใช้นิ้วหัวแม่มือกด (<strong>2-Thumb technique</strong>) ดีกว่าการใช้ 2 นิ้ว</li>
                <li><strong>จังหวะและอัตราส่วน:</strong> กดหน้าอกสลับช่วยหายใจ <strong>3 : 1</strong> (กด 90 ครั้ง : บีบ 30 ครั้ง ใน 1 นาที) นับ <em>"หนึ่ง และ สอง และ สาม และ บีบ"</em> ทำต่อเนื่อง 45–60 วินาทีแล้วประเมินซ้ำ</li>
                <li><strong style="color: #7e22ce;">การให้ยา Epinephrine (1:10,000):</strong> ให้เมื่อทำ PPV + กดหน้าอกครบ 30 วินาทีแล้ว HR ยัง &lt; 60 ครั้ง/นาที ขนาด <strong>0.1–0.3 ml/kg ทางหลอดเลือดดำสะดือ (UV)</strong> (หรือ 0.5–1 ml/kg ทางท่อช่วยหายใจ)</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">4. ขนาดอุปกรณ์และการใส่ท่อช่วยหายใจทารก</h4>
            <ul style="padding-left: 20px;">
                <li><strong>ขนาดท่อช่วยหายใจ (ETT):</strong> น้ำหนัก &lt; 1,000 g (เบอร์ 2.5) &bull; 1,000–2,000 g (เบอร์ 3.0) &bull; 2,000–3,000 g (เบอร์ 3.5) &bull; &gt; 3,000 g (เบอร์ 3.5–4.0)</li>
                <li><strong>ความลึกท่อ (ถึงริมฝีปากบน):</strong> ใช้สูตร <code>น้ำหนักตัว (กิโลกรัม) + 6 เซนติเมตร</code> (เวลาใส่ท่อไม่ควรเกิน 30 วินาที) และใช้ Laryngoscope เบอร์ 0 (Preterm) หรือ เบอร์ 1 (Term)</li>
            </ul>
        `
    },
    laws_ethics: {
        title: "11. Laws & Ethics (กฎหมายและจรรยาบรรณการแพทย์ฉุกเฉิน)",
        content: `
            <p style="background: #f1f5f9; color: #334155; padding: 8px 12px; border-radius: 6px; font-size: 0.9rem; margin-bottom: 12px;">
                <strong>⚖️ หลักกฎหมายสำคัญ:</strong> <strong>พ.ร.บ.การแพทย์ฉุกเฉิน พ.ศ. 2551</strong> (จัดตั้ง กพฉ., สพฉ., กองทุน และคุ้มครองผู้ปฏิบัติงาน) &bull; <strong>ป.อาญา มาตรา 374:</strong> ผู้ใดเห็นผู้อื่นตกอยู่ในภยันตรายแห่งชีวิตซึ่งตนอาจช่วยได้โดยไม่ควรกลัวอันตรายแต่ไม่ช่วย ต้องระวางโทษจำคุกไม่เกิน 1 เดือน หรือปรับไม่เกิน 10,000 บาท หรือทั้งจำทั้งปรับ
            </p>

            <h4 style="color: #0f172a; margin-top: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. ขอบเขตและบทบาทหน้าที่เวชกรฉุกเฉินขั้นพื้นฐาน (EMT)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong>การกำกับดูแล:</strong> ปฏิบัติงานภายใต้คำสั่งถาวร (Standing Order) และการอำนวยการของแพทย์ผู้ควบคุมระบบ โดยยึดถือประโยชน์และความปลอดภัยของผู้ป่วยเป็นสำคัญ</li>
                <li><strong>หัตถการที่ทำได้ตามขอบเขต:</strong> เปิดทางเดินหายใจ, กดกระดูกไครคอยด์ (Cricoid pressure), ใส่ Oral airway, ดูดเสมหะด้วยลูกสูบยาง, ช่วยหายใจ (Mouth-to-mouth, Pocket mask, Ambu bag), ให้ออกซิเจน, ใช้เครื่อง Pulse oximeter, ขันชะเนาะ (Arterial tourniquet), ทำ CPR ขั้นพื้นฐาน, ประเมินตรวจร่างกายเบื้องต้น, ยกเคลื่อนย้ายผู้ป่วย, ใช้วิทยุสื่อสาร และขับรถพยาบาลตามกฎจราจร</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">2. การให้ความยินยอมในการรักษา (Consent)</h4>
            <ul style="margin-bottom: 12px; padding-left: 20px;">
                <li><strong style="color: #0284c7;">1) การยินยอมโดยแสดงออกชัดเจน (Expressed Consent):</strong> ผู้ป่วยต้องบรรลุนิติภาวะและมีสติสัมปชัญญะ โดยผู้ปฏิบัติงานต้องบอกกล่าวถึงขั้นตอนการช่วยเหลือให้ผู้ป่วยรับทราบและยินยอมก่อน</li>
                <li><strong style="color: #d97706;">2) การยินยอมโดยนัย (Implied Consent):</strong> ใช้ในกรณีผู้ป่วย<strong>ไม่รู้สึกตัว</strong> และจำเป็นต้องได้รับการช่วยเหลืออย่างเร่งด่วนเพื่อช่วยชีวิต</li>
                <li><strong style="color: #dc2626;">3) เด็กและผู้ป่วยทางสมอง:</strong> ต้องได้รับความยินยอมจากบิดามารดาหรือผู้มีอำนาจตามกฎหมาย <u>ยกเว้นในกรณีฉุกเฉิน</u>ที่ต้องช่วยชีวิตทันที</li>
            </ul>

            <h4 style="color: #0f172a; margin-top: 10px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">3. การรักษาความลับและวัตถุพยานทางกฎหมาย</h4>
            <ul style="padding-left: 20px;">
                <li><strong>การรักษาความลับและสิทธิผู้ป่วย:</strong> <u>ห้ามเปิดเผย</u>ข้อมูลอาการหรือประวัติของผู้ป่วยที่เป็นความลับต่อบุคคลภายนอกที่ไม่เกี่ยวข้อง</li>
                <li><strong>การรักษาวัตถุพยานในที่เกิดเหตุ:</strong>
                    <br>&bull; <u>ห้ามยุ่งเกี่ยว</u>หรือเคลื่อนย้ายสิ่งของในจุดเกิดเหตุที่ไม่เกี่ยวข้องกับการรักษาพยาบาล
                    <br>&bull; <u>ห้ามตัดเสื้อผ้า</u>ผ่านบริเวณรูกระสุนปืนหรือรอยถูกทิ่มแทง (ให้ตัดเลี่ยงบริเวณดังกล่าวเพื่อคงสภาพหลักฐานทางนิติวิทยาศาสตร์)
                </li>
                <li><strong>การจดบันทึกหลักฐาน:</strong> สังเกตและจดบันทึกสิ่งผิดปกติในสถานที่เกิดเหตุ รวมถึงอาการและบาดแผลของผู้ป่วยให้ละเอียดครบถ้วน เพื่อใช้เป็นหลักฐานทางกฎหมาย</li>
            </ul>
        `
    },
};

// ฟังก์ชันเปิด-ปิด Modal
function openModal(topicKey) {
    const modal = document.getElementById("infoModal");
    const title = document.getElementById("modalTitle");
    const body = document.getElementById("modalBody");

    if (moduleData[topicKey]) {
        title.innerText = moduleData[topicKey].title;
        body.innerHTML = moduleData[topicKey].content;
        modal.style.display = "block";
    }
}

function closeModal() {
    document.getElementById("infoModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("infoModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

// ฟังก์ชันกรองตารางในหน้า reference.html
function filterTable(category, clickedBtn) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');

    const sections = document.querySelectorAll('.ref-section');
    sections.forEach(section => {
        if (category === 'all' || section.getAttribute('data-category') === category) {
            section.style.display = 'block';
        } else {
            section.style.display = 'none';
        }
    });
}
