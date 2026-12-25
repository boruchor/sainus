"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCT_DESCRIPTIONS } from "@/components/Gallery/productDescriptions";

type Language = "mn" | "en";
const LanguageContext = createContext<{ language: Language; toggle: () => void }>({
  language: "mn",
  toggle: () => {},
});

// Text is keyed by the Mongolian copy already used across the site. Keeping the
// switch here lets existing sections, cards, forms, and dialogs change together.
const COPY: Record<string, string> = {
  "Үйлчилгээ": "Services", "Төсөл": "Projects", "Бидний тухай": "About us", "Холбоо барих": "Contact",
  "Үнийн санал": "Get a quote", "Үнийн санал авах": "Request a quote", "Үндсэн цэс": "Main menu",
  "Цэс хаах": "Close menu", "Цэс нээх": "Open menu", "Үйлчилгээтэй танилцах": "Explore our services",
  "Танилцуулга": "Introduction", "Цэвэр усны шийдлийг эх үүсвэрээс хэрэглээ хүртэл цогцоор нь хүргэнэ. Гүний худаг, усны нөөцийн сав, шүүлтүүрийн систем болон ариутгалын үйлчилгээг таны хэрэгцээнд тохируулан санал болгоно.": "Complete clean water solutions, from source to tap. We tailor deep wells, water storage tanks, filtration systems, and disinfection services to your needs.",
  "Үндэсний": "A complete", "усны": "water solution", "цогц": "for Mongolia", "шийдэл": "solution", "Гүний худаг": "Deep wells", "Усны нөөцийн сав": "Water storage tanks", "Усны шүүлтүүр": "Water filtration", "Ариутгал халдваргүйтгэл": "Cleaning and disinfection",
  "Гүний өрөмдлөг": "Well drilling", "Худгын төхөөрөмж угсралт": "Well equipment installation", "Худгын барилга": "Well construction", "Ухаалаг худгын систем": "Smart well systems", "FRP нөөцийн сав": "FRP storage tanks", "GRP нөөцийн сав": "GRP storage tanks", "Нержин сав": "Stainless steel tanks", "Өрхийн хэрэглээний шүүлтүүр": "Residential filters", "Албан байгууллагын цогц систем": "Commercial systems", "Усны савны цэвэрлэгээ": "Tank cleaning", "Хортон шавж устгах": "Pest control",
  "Худгаас цорго хүртэл": "From well to tap", "Үйлчилгээ үзэх": "View services", "Доош": "Scroll down", "Нүүр": "Home", "Зам": "Breadcrumb",
  "Гүний худгаас эхлээд нөөцийн сав, шүүлтүүр, ариутгал хүртэл усны бүх шийдэл нэг дор.": "All your water needs in one place, from deep wells and storage tanks to filtration and disinfection.", "Зураг үзэх": "View gallery",
  "Бидний үйлчилгээ": "Our services", "чиглэл": "areas", "үйлчилгээ": "services", "Таны төсөлд тохирсон шийдэл": "A solution tailored to your project",
  "Бидний": "Our", "Хамтран ажилладаг": "Organizations", "байгууллагууд": "we work with", "Бидний түншүүд": "Our partners",
  "Яагаад биднийг сонгох вэ?": "Why choose us?", "Хэрэгжүүлсэн төсөлүүд": "Our projects", "Түгээмэл асуултууд": "Frequently asked questions",
  "Зургийн галерей": "Gallery", "зураг": "photos", "Бүтээгдэхүүн": "Product", "Нөөцийн сав": "Storage tank", "Шүүлтүүр": "Filtration", "Ариутгал": "Disinfection", "Хэт ягаан туяаны халдваргүйжүүлэлт": "UV disinfection", "Худаг ба цэвэрлэгээ": "Wells and cleaning", "Өрхийн ус цэвэршүүлэгч": "Residential water purifiers", "Төвлөрсөн болон үйлдвэрийн систем": "Central and industrial systems", "Шүүлтүүр ба мембран": "Filters and membranes", "Насос, клапан ба дагалдах хэрэгсэл": "Pumps, valves, and accessories",
  "Хаах": "Close", "Өмнөх": "Previous", "Дараах": "Next", "Бүгд": "All", "Угсралт": "Installation", "Цэвэрлэгээ": "Cleaning", "Үйлчилгээгээр шүүх": "Filter by service",
  "Цэс": "Menu", "Дээш буцах": "Back to top", "Усны төслөө": "Let’s start", "эхлүүлье": "your water project", "Худгаас цорго хүртэл. Зураг төсөл, угсралт, засвар үйлчилгээг нэг дороос.": "From well to tap. Design, installation, and maintenance in one place.", "Үнийн санал авах хүсэлт": "Request a quote", "Гүний худаг бүтээн байгуулалт": "Deep well development", "Усны нөөцийн сав угсралт": "Water tank installation", "Усны шүүлтүүрийн систем": "Water filtration systems", "Имэйлээр хүсэлт бэлтгэх ↗": "Prepare request by email ↗", "Нэр": "Name", "Холбоо барих утас": "Phone", "Байршил": "Location", "Нэмэлт мэдээлэл": "Additional details", "Үйлчилгээ сонгох": "Choose a service",
  "Бид бараа бүтээгдэхүүнээ захиалан авдаг итгэмжлэгдсэн нийлүүлэгч байгууллагууд.": "Trusted suppliers from whom we source our products.", "Нөөцийн сав угсралт": "Tank installation", "Нөөцийн сав цэвэрлэгээ": "Tank cleaning", "Бүх эрх хуулиар хамгаалагдсан.": "All rights reserved.", "©": "©",
  "Ухаалаг худгийн бүтээн байгуулалт": "Smart well development", "Өмнөговь аймгийн ундны ус цэвэршүүлэх систем": "Drinking water treatment system in Umnugovi", "Уул уурхай, барилга байгууламжийн усны нөөцийн сав угсралт": "Water tank installation for mining and construction",
  "FRP усны нөөцийн сав": "FRP water storage tank", "GRP усны нөөцийн сав": "GRP water storage tank", "Зэвэрдэггүй ган угсармал усны нөөцийн сав": "Stainless steel modular water tank", "Урвуу осмосын мембран шүүлтүүр (RO мембран)": "Reverse osmosis membrane (RO)", "Ус зөөлрүүлэгчийн гар ажиллагаатай удирдлагын клапан": "Manual water softener control valve", "RO мембран шүүлтүүрийн керамик гэр": "RO membrane pressure housing", "Гал тогооны ус цэвэршүүлэгч крант": "Water purifier kitchen faucet", "UF мембран шүүлтүүрийн систем": "UF membrane filtration system", "RO50 ахуйн урвуу осмосын ус цэвэршүүлэгч": "RO50 home water purifier", "CR100 ширээний RO + UV ус цэвэршүүлэгч": "CR100 countertop RO + UV purifier", "халуун, хүйтэн ус түгээгч төхөөрөмж": "Hot and cold water dispenser", "Төвлөрсөн ус шүүлтүүрийн систем": "Central water filtration system", "RO + UF хосолсон ус цэвэршүүлэх систем": "Combined RO + UF water treatment system", "PP Шүүлтүүр": "PP filter cartridge", "хэт ягаан туяаны (UV) ус халдваргүйжүүлэх төхөөрөмж": "UV water disinfection unit", "Зэвэрдэггүй ган их бие бүхий UF шүүлтүүрийн систем (UF)": "Stainless steel UF filtration system", "Босоо олон шатлалт зэвэрдэггүй ган даралт нэмэгдүүлэх насос": "Vertical multistage stainless steel booster pump", "FRP элс болон механик шүүлтүүрийн даралтат сав": "FRP pressure vessel for sand and mechanical filtration", "PE давсны уусмалын сав": "PE brine tank", "Ус шүүлтүүрийн автомат электрон удирдлагын клапан": "Automatic electronic filter control valve", "гар ажиллагаатай олон замт удирдлагын клапан": "Manual multiport control valve",
  "Гүний худгийн хайгуул, өрөмдлөг": "Well surveying and drilling", "Худгийн тоног төхөөрөмж угсралт": "Well equipment installation", "Худгийн барилга байгууламж": "Well construction", "Ухаалаг худгийн хяналтын систем": "Smart well monitoring system", "Зэвэрдэггүй ган усны нөөцийн савны нийлүүлэлт, угсралт": "Stainless steel water tank supply and installation", "Савны нэмэлт тоноглол, дагалдах системийн угсралт": "Tank accessories and system installation", "Өрхийн хэрэглээний шүүлтүүр (3-аас 6 шүүлтүүртэй)": "Residential filter with 3 to 6 stages", "Албан байгууллагын хэрэглээнд зориулсан томоохон шүүлтүүрийн цогц систем": "Large scale commercial filtration system", "Усны нөөцийн сав цэвэрлэгээ ариутгал": "Water tank cleaning and disinfection",
  "Байгууллага": "Company", "Лаборатори": "Laboratory", "Усны шинжилгээ": "Water testing", "хийлгэдэг байгууллага": "laboratories", "Монгол Улс": "Mongolia", "Ус сувгийн удирдах газар, Улаанбаатар": "Water Supply and Sewerage Authority, Ulaanbaatar",
};

Object.assign(COPY, {
  "Гүний худаг ухах": "Deep well drilling", "5 шатлалт шүүлтүүр": "Five stage water filter", "Усны нөөцийн сав цэвэрлэгээ ариутгал": "Water tank cleaning and disinfection", "FRP усны нөөцийн савны нийлүүлэлт, угсралт": "FRP water tank supply and installation", "GRP усны нөөцийн савны нийлүүлэлт, угсралт": "GRP water tank supply and installation", "Бидний": "Our", "Үйлчилгээ үзүүлдэг": "Service provider",
  "Монгол Улсын 12 аймагт 30 гаруй ухаалаг худгийн системийн бүтээн байгуулалт, тоног төхөөрөмжийн угсралт, автомат удирдлагын шийдлийг хэрэгжүүлсэн. Мөн суурилуулсан системүүдийн технологийн шинэчлэл, засвар үйлчилгээ, хэвийн ажиллагааг хангах чиглэлээр ажиллаж байна.": "We have delivered more than 30 smart well systems across 12 Mongolian provinces, including equipment installation and automated controls. We also provide technology upgrades, maintenance, and operational support for installed systems.",
  "Өмнөговь аймгийн ундны ус хангамжийн эх үүсвэрт зориулан ус цэвэршүүлэх системийг нийлүүлж, суурилуулсан. Төслийн хүрээнд усны чанарын үзүүлэлт, хэрэглээний шаардлагад нийцсэн технологийн шийдлийг нэвтрүүлж, тоног төхөөрөмжийн ашиглалт, технологийн тохируулга, засвар үйлчилгээний ажлыг гүйцэтгэж байна.": "We supplied and installed a drinking water treatment system for a water source in Umnugovi Province. The project uses technology selected for local water quality and demand, with equipment operation, process tuning, and maintenance support.",
  "Уул уурхай, үйлдвэр, орон сууц, барилга байгууламжийн ус хангамжийн хэрэгцээнд зориулан FRP, GRP болон зэвэрдэггүй ган усны нөөцийн савны нийлүүлэлт, угсралт, суурилуулалтын ажлыг гүйцэтгэж ирсэн. Захиалагчийн хэрэгцээ, усны хэрэглээ, талбайн нөхцөлд тохируулан өөр өөр багтаамж, хийц бүхий нөөцийн савны шийдлийг хэрэгжүүлж ирсэн.": "We supply and install FRP, GRP, and stainless steel water tanks for mines, factories, homes, and other facilities. Tank capacity and design are selected to suit the customer's demand and site conditions.",
  "Гүний худгийн хайгуул, өрөмдлөгөөс эхлэн насос болон ус татах тоног төхөөрөмжийн нийлүүлэлт, угсралт, автомат удирдлагын систем, худгийн барилга байгууламжийн ажлыг нэгдсэн шийдлээр гүйцэтгэнэ.": "We provide an end to end well solution, from site surveys and drilling to pumps, water lifting equipment, installation, automated controls, and well structures.",
  "Айл өрх, албан байгууллага, үйлдвэр, уул уурхай, барилга байгууламжийн ус хангамжийн хэрэгцээнд зориулан усны нөөцийн савыг багтаамж, материал, ашиглалтын орчин болон техникийн шаардлагад нийцүүлэн сонгож, нийлүүлж, угсарч суурилуулна.": "We select, supply, and install water tanks for homes, businesses, factories, mines, and buildings, matching capacity and materials to operating conditions and technical requirements.",
  "Усны эх үүсвэр, химийн найрлага, бохирдлын үзүүлэлт болон хэрэглээний шаардлагад үндэслэн механик, нүүрсэн, зөөлрүүлэх, мембран шүүлтүүр зэрэг технологийг хослуулсан ус цэвэршүүлэх системийг төлөвлөж, нийлүүлж, угсарна. Ингэснээр усан дахь элс, зэв, тунадас, хлор, хатуулаг болон бусад бохирдуулагчийн хэмжээг тохирох технологийн тусламжтайгаар бууруулна.": "We design, supply, and install treatment systems based on the water source, chemistry, contaminants, and demand. Mechanical, carbon, softening, and membrane technologies can be combined to reduce sediment, rust, chlorine, hardness, and other contaminants.",
  "Усны нөөцийн савны доторх лаг, тунадас болон бохирдлыг зориулалтын тоног төхөөрөмжөөр цэвэрлэж, батлагдсан технологийн зааврын дагуу халдваргүйтгэл хийнэ. Савны хийцээс хамааран халуун уур, хэт ягаан туяа болон зориулалтын халдваргүйжүүлэх технологийг ашиглаж, цэвэрлэгээ, ариутгалын ажлын чанарыг хянана.": "We remove sludge, sediment, and contamination from water tanks using purpose built equipment, then disinfect them using approved procedures. Depending on tank construction, we use steam, UV, or other suitable disinfection methods and check the quality of the work.",
  "SAINUS.MN брэндийг хөгжүүлэгч Ирмүүн Бармат ХХК нь ундны усны хангамж, цэвэршүүлэлт, хадгалалт, ариутгал, халдваргүйтгэлийн чиглэлээр 23 жилийн туршлагатай мэргэжлийн хамт олон юм.": "Irmuun Barmat LLC, the company behind SAINUS.MN, is a team of water professionals with 23 years of experience in drinking water supply, treatment, storage, cleaning, and disinfection.",
  "Бид орчин үеийн технологи, инженерийн дэвшилтэт шийдэлд тулгуурлан гүний худгийн хайгуул, өрөмдлөг, ус татах тоног төхөөрөмжийн нийлүүлэлт, угсралт, усны нөөцийн савны зураг төсөл, нийлүүлэлт, угсралт, ус цэвэршүүлэх, шүүх системийн суурилуулалт, ундны усны нөөцийн савны цэвэрлэгээ, ариутгал, халдваргүйтгэлийн үйлчилгээг цогцоор нь гүйцэтгэдэг.": "Using modern technology and engineering, we deliver complete services: well surveys and drilling, water lifting equipment, tank design and installation, water treatment systems, and drinking water tank cleaning and disinfection.",
  "Бид айл өрх, аж ахуйн нэгж, албан байгууллага, үйлдвэр, уул уурхайн салбарын хэрэгцээ, шаардлагад нийцсэн найдвартай, эрүүл ахуйн шаардлага хангасан ус хангамжийн шийдлийг мэргэжлийн түвшинд хүргэхийг зорин ажилладаг.": "We provide reliable, professionally delivered water supply solutions that meet the needs of homes, businesses, factories, and the mining sector, while meeting hygiene requirements.",
  "Танд нэмэлт мэдээлэл, мэргэжлийн зөвлөгөө хэрэгтэй байна уу?": "Need more information or expert advice?",
  "Манай мэргэжлийн багтай холбогдож, ундны усны хангамж, нөөцийн сав, шүүлтүүрийн систем болон ариутгал халдваргүйжүүлэлтийн үйлчилгээний талаар үнэ төлбөргүй зөвлөгөө, үнийн санал аваарай.": "Contact our team for free advice and a quote on drinking water supply, storage tanks, filtration systems, cleaning, and disinfection.",
  "Улаанбаатар хот, Баянзүрх дүүрэг 12 дугаар хороо, Смарт моторс барилгын 301 тоот": "Office 301, Smart Motors Building, 12th Khoroo, Bayanzurkh District, Ulaanbaatar, Mongolia",
  "Имэйл програмд хүсэлтээ нээгээд илгээнэ үү. Мөн info@irmuunbarmat.mn хаягаар шууд холбогдож болно.": "Your email app is ready with the request. You can also contact us directly at info@irmuunbarmat.mn.",
  "Олон жилийн туршлагатай": "Years of experience", "Орчин үеийн технологи": "Modern technology", "Мэргэжлийн инженерийн баг": "Professional engineering team", "Цогц шийдэл": "Complete solutions", "Чанартай найдвартай ажиллагаа": "Quality and reliability", "Баталгаат засвар үйлчилгээ": "Guaranteed maintenance", "SAINUS.MN. Ундны усны цогц шийдэл.": "SAINUS.MN. Complete drinking water solutions.", "Сайн ус. Ундны усны цогц шийдэл.": "Sain Us. Complete drinking water solutions.",
  "Өрхийн усны шүүлтүүрийн систем": "Home water filtration system", "Усны шүүлтүүрийн төхөөрөмж": "Water filtration equipment", "Угсармал усны нөөцийн сав": "Modular water storage tank", "Үйлдвэрийн ус цэвэршүүлэх шүүлтүүрийн систем": "Industrial water filtration system", "3 шатлалт шүүлтүүрийн систем": "Three stage filtration system", "Нержин усны нөөцийн сав": "Stainless steel water tank",
  "Бараа бүтээгдэхүүн": "Products", "Усны насос": "Water pumps", "байгууллага": "organizations", "Шинжлэх ухааны академи": "Academy of Sciences", "Усны төв лаборатори": "Central Water Laboratory", "Нүдэнд тунгалаг харагдах ус ч шинжилгээ шаарддаг. Бид ундны усны чанарыг итгэмжлэгдсэн лабораториудаар шинжлүүлдэг.": "Even clear-looking water needs testing. We have drinking water quality analyzed by accredited laboratories.", "Худгаас": "From well", "цорго": "to tap", "хүртэл": "to", "Төслийн": "Project", "Сайн ус": "Sain Us",
  "үйлчилгээ үзүүлдэг": "Services for", "түншүүд": "partners", "Хамтран ажилладаг байгууллагууд": "Organizations we work with",
  "Усны нөөцийн савны нийлүүлэлт, угсралт": "Water tank supply and installation",
  "Өрхийн хэрэглээний ундны усны шүүлтүүрийн систем. Шаталсан шүүлтүүрээр механик хольц болон усны амт, үнэрт нөлөөлөх бохирдлыг бууруулна.": "A household drinking water filtration system. Its staged filters reduce particles and contaminants that affect taste and odor.", "Ахуйн ус цэвэршүүлэх зориулалттай шүүлтүүрийн төхөөрөмж. Усны хэрэглээний цэгт суурилуулж, шүүсэн усаар хангана.": "A filter unit for household water treatment. Installed at the point of use to provide filtered water.",
  "Усны нөөцийн савны дотор талыг цэвэрлэж, ариутгах үйлчилгээ.": "Water tank interior cleaning and disinfection service.", "Барилга байгууламжийн ус хангамжид зориулсан нөөцийн сав. Зурагт савны доторх цэвэрлэгээ, үйлчилгээний ажлыг харуулав.": "A water storage tank for building supply. The photo shows interior tank cleaning and maintenance.", "Үйлдвэрийн ус хангамжид зориулсан олон шатлалт шүүлтүүрийн систем.": "A multistage filtration system for industrial water supply.", "Гурван шаттай ус шүүлтүүрийн систем. Тунадас, механик хольцыг бууруулах урьдчилсан шүүлтүүрүүдтэй.": "A water filter with three stages and prefilters that reduce sediment and mechanical impurities.", "Барилга, үйлдвэр болон уул уурхайн ус хангамжид зориулсан модульчлагдсан усны нөөцийн сав. Талбай дээр угсарч, шаардлагатай багтаамжаар өргөтгөх боломжтой.": "A modular storage tank for buildings, factories, and mines. It is assembled on site and can be expanded to the required capacity.", "Гүний усны эх үүсвэр гаргах өрөмдлөгийн ажил. Худаг нь ус хангамжийн системд холбогдон ашиглагдана.": "Drilling to access groundwater, with the completed well connected to a water supply system.", "Ундны усны шүүлтүүрийн олон шатлалт систем. Механик хольц болон усны амт, үнэрт нөлөөлөх бохирдлыг бууруулахад ашиглана.": "A multistage drinking water filter that reduces particles and contaminants affecting taste and odor.", "Зэвэрдэггүй ган хавтангаар угсарсан, ундны болон ахуйн ус хадгалах зориулалттай нөөцийн сав.": "A stainless steel panel tank for drinking and domestic water storage.",
  "Гүний худаг гаргахад хэр хугацаа шаардагдах вэ?": "How long does it take to drill a deep well?", "Ажлын хугацаа нь газрын геологийн нөхцөл, өрөмдлөгийн гүн, ажлын цар хүрээ болон тоног төхөөрөмжөөс хамаарч өөр өөр байна.": "The schedule depends on geology, drilling depth, project scope, and equipment.",
  "Худгийн насос, автомат удирдлагын систем угсарч өгөх үү?": "Can you install a well pump and automatic control system?", "Тийм. Худгийн зориулалт, усны ундарга, шаардлагатай хүчин чадалд тохируулан насос, тоног төхөөрөмж, автомат удирдлагын системийг нийлүүлж, угсарч суурилуулна.": "Yes. We supply and install pumps, equipment, and automated controls suited to the well, water yield, and required capacity.",
  "Усны нөөцийн савыг ямар материалаар хийдэг вэ?": "What materials are water tanks made from?", "Усны зориулалт, багтаамж, ашиглалтын орчин, шаардлагад үндэслэн FRP, GRP болон зэвэрдэггүй ган зэрэг материалаар үйлдвэрлэсэн савыг санал болгодог.": "We recommend FRP, GRP, or stainless steel tanks based on water use, capacity, site conditions, and requirements.",
  "Нөөцийн савны багтаамжийг хэрхэн зөв сонгох вэ?": "How do I choose the right tank capacity?", "Өдөрт хэрэглэх усны хэмжээ, хэрэглэгчийн тоо, усны эх үүсвэрийн хүчин чадал, нөөцлөх хугацаанд үндэслэн савны багтаамжийг тооцож сонгоно.": "Capacity is calculated from daily water use, number of users, source capacity, and the required reserve period.",
  "Том оврын усны нөөцийн сав угсарч суурилуулдаг уу?": "Do you install large water tanks?", "Тийм. Уул уурхай, үйлдвэр, орон сууц, барилга байгууламж болон бусад зориулалтын том оврын усны нөөцийн савны нийлүүлэлт, угсралт, суурилуулалтыг гүйцэтгэнэ.": "Yes. We supply and install large tanks for mines, factories, residential buildings, and other facilities.",
  "Ундны усны шүүлтүүрийг хэрхэн сонгох вэ?": "How should I choose a drinking water filter?", "Усны лабораторийн шинжилгээ, химийн найрлага, бохирдлын үзүүлэлт болон хэрэглээний хэмжээнд үндэслэн тохирох шүүлтүүрийн системийг сонгодог.": "Choose a system based on laboratory results, water chemistry, contaminants, and the amount of water used.",
  "Усны шүүлтүүр бүх төрлийн бохирдлыг цэвэрлэж чадах уу?": "Can one water filter remove every type of contaminant?", "Нэг төрлийн шүүлтүүр бүх төрлийн бохирдлыг бүрэн цэвэрлэх боломжгүй. Усны химийн найрлага, бохирдлын үзүүлэлтээс хамааран механик, нүүрсэн, зөөлрүүлэх, төмөр манган бууруулах, мембран шүүлтүүр зэрэг тохирох технологийг сонгон хослуулж ашигладаг.": "A single filter cannot remove every contaminant. The right combination of mechanical, carbon, softening, iron and manganese removal, or membrane technologies depends on water chemistry and test results.",
  "Шүүлтүүрийн материалыг хэр хугацаанд солих шаардлагатай вэ?": "How often should filter media be replaced?", "Шүүлтүүрийн материалын ашиглалтын хугацаа нь усны чанар, хэрэглээний хэмжээ, төхөөрөмжийн төрөл болон ашиглалтын нөхцөлөөс хамаарна. Тогтмол үзлэг, үйлчилгээ хийлгэж, шаардлагатай үед материалыг солино.": "Replacement intervals depend on water quality, usage, equipment type, and operating conditions. Schedule regular inspections and replace media when needed.",
  "Усны нөөцийн савыг хэдий хугацаанд нэг удаа цэвэрлэж ариутгах шаардлагатай вэ?": "How often should a water tank be cleaned and disinfected?", "Цэвэрлэгээ, ариутгалын давтамж нь савны ашиглалтын нөхцөл, усны чанар, бохирдлын түвшин болон эрүүл ахуйн шаардлагаас хамаарна. Тогтмол үзлэг хийж, шаардлагатай давтамжаар цэвэрлэж ариутгах нь зүйтэй.": "Frequency depends on tank use, water quality, contamination, and hygiene requirements. Inspect regularly and clean and disinfect as needed.",
  "Үнийн санал хэрхэн авах вэ?": "How can I request a quote?", "Манай байгууллагын утас, цахим шуудан болон вэбсайтын хүсэлтийн хэсгээр холбогдож үйлчилгээний төрөл, байршил, шаардлагатай хүчин чадал болон бусад мэдээллийг илгээснээр үнийн санал авах боломжтой.": "Contact us by phone, email, or the website request form with the service, location, required capacity, and other details to receive a quote.",
});

const PRODUCT_EN = [
  "FRP/GRP water storage tank resistant to corrosion, for drinking and domestic water supply.",
  "Modular stainless steel tank assembled with bolted panels for drinking and domestic water storage in buildings, factories, and mines.",
  "A 220 W ultraviolet C disinfection unit that inactivates microorganisms in water without chemicals.",
  "Stainless steel UF filter for homes and buildings that reduces sediment, rust, suspended matter, and fine particles.",
  "High efficiency vertical multistage stainless steel pump for boosting water pressure and maintaining steady supply.",
  "FRP pressure vessel resistant to corrosion, for sand or other media, reducing suspended solids and turbidity.",
  "100 liter PE tank resistant to chemicals, for preparing and storing brine used to regenerate water softener resin.",
  "Electronic control valve that automates filtration, backwash, brine draw, regeneration, and rinse cycles.",
  "Manual multiport valve for filtration, backwash, brine draw, rinse, and resin regeneration modes.",
  "RO membrane element that reduces dissolved salts, minerals, heavy metals, organic compounds, and trace contaminants.",
  "Manual multiport valve for controlling filtration, backwash, brine draw, regeneration, and rinsing in a water softener.",
  "Housing rated for pressure that seals an RO membrane and separates purified water from feed water.",
  "Kitchen faucet resistant to corrosion that dispenses filtered drinking water separately.",
  "Stainless steel UF system that removes suspended solids, colloids, turbidity, and microorganisms before further treatment.",
  "Household RO system with multistage prefilters to reduce particles, chlorine, dissolved salts, and heavy metals.",
  "Countertop RO purifier combining multistage filtration and UV disinfection.",
  "Electric dispenser for water bottles providing hot and cold water for homes and offices.",
  "Multistage filter system for whole buildings that reduces particles, sediment, rust, chlorine, and other contaminants.",
  "Drinking water purifier combining RO and UF technologies to reduce particles, chlorine, dissolved salts, and heavy metals.",
  "PP mechanical filter cartridge that captures sand, rust, sludge, turbidity, and suspended solids.",
];
for (const [index, description] of PRODUCT_DESCRIPTIONS.entries()) COPY[description] = PRODUCT_EN[index];

const reverse = Object.fromEntries(Object.entries(COPY).reverse().map(([mn, en]) => [en, mn]));
const normalized = (value: string) => value.replace(/\s+/g, " ").trim();
export const translateText = (value: string, language: Language) =>
  language === "en" ? COPY[normalized(value)] ?? value : reverse[normalized(value)] ?? value;

function translate(root: ParentNode, language: Language) {
  const map = language === "en" ? COPY : reverse;
  if (root instanceof HTMLElement) {
    const blocks = [...root.querySelectorAll<HTMLElement>("p, summary")];
    if (root.matches("p, summary")) blocks.unshift(root);
    for (const el of blocks) {
      const key = normalized(el.textContent ?? "");
      if (map[key]) el.textContent = map[key];
    }
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const before = node.nodeValue ?? "";
    const key = normalized(before);
    if (!key) continue;
    const value = map[key];
    if (!value) continue;
    const lead = before.match(/^\s*/)?.[0] ?? "";
    const tail = before.match(/\s*$/)?.[0] ?? "";
    node.nodeValue = `${lead}${value}${tail}`;
  }
  if (root instanceof HTMLElement) {
    for (const el of [root, ...Array.from(root.querySelectorAll<HTMLElement>("[aria-label], [placeholder], [title]"))]) {
      for (const attr of ["aria-label", "placeholder", "title"]) {
        const value = el.getAttribute(attr);
        if (value && map[normalized(value)]) el.setAttribute(attr, map[normalized(value)]);
      }
    }
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("mn");
  useEffect(() => {
    document.documentElement.lang = language;
    translate(document.body, language);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData") translate(record.target.parentElement ?? document.body, language);
        else for (const node of Array.from(record.addedNodes)) if (node instanceof HTMLElement) translate(node, language);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [language]);
  const value = useMemo(() => ({ language, toggle: () => setLanguage((current) => {
    return current === "mn" ? "en" : "mn";
  }) }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
