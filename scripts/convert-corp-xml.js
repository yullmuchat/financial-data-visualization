const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');

// corp.xml 파일 경로 (사용자 Downloads 폴더)
const corpXmlPath = path.join(process.env.USERPROFILE || process.env.HOME, 'Downloads', 'corp.xml');
const outputPath = path.join(__dirname, '..', 'public', 'data', 'corps.json');

// 디렉토리가 없으면 생성
const outputDir = path.dirname(outputPath);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('corp.xml 파일을 JSON으로 변환 중...');
console.log('입력 파일:', corpXmlPath);
console.log('출력 파일:', outputPath);

// XML 파일 읽기
fs.readFile(corpXmlPath, 'utf8', (err, data) => {
  if (err) {
    console.error('파일 읽기 오류:', err);
    process.exit(1);
  }

  // XML을 JSON으로 파싱
  const parser = new xml2js.Parser();
  parser.parseString(data, (err, result) => {
    if (err) {
      console.error('XML 파싱 오류:', err);
      process.exit(1);
    }

    // 회사 리스트 추출 및 정리
    const corps = result.result.list.map(item => ({
      corp_code: item.corp_code[0],
      corp_name: item.corp_name[0],
      corp_eng_name: item.corp_eng_name[0]?.trim() || '',
      stock_code: item.stock_code[0] || '',
      modify_date: item.modify_date[0]
    }));

    // JSON 파일로 저장
    fs.writeFile(outputPath, JSON.stringify(corps, null, 2), 'utf8', (err) => {
      if (err) {
        console.error('파일 쓰기 오류:', err);
        process.exit(1);
      }
      console.log(`✅ 변환 완료! ${corps.length}개 회사 정보가 저장되었습니다.`);
    });
  });
});

