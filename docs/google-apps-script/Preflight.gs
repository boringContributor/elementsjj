function verifyArchiveOnly() {
  const p = PropertiesService.getScriptProperties();
  if (p.getProperty('WAIVER_MODE') !== 'test') throw Error('Expected test mode');
  const confirmedFolder = folderCheck_(p);
  if (confirmedFolder !== p.getProperty('WAIVER_FOLDER_ID')) throw Error('Archive mismatch');
  console.log(JSON.stringify({mode: 'test', archiveAccessVerified: true, mailQuotaAvailable: MailApp.getRemainingDailyQuota() > 0, mailSent:false, fileWritten:false}));
}
