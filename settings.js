module.exports = {
    flowFile: 'flows.json',
    // ปิดระบบเข้ารหัส credentials เพื่อให้ดึง ${HIVEMQ_PASS} จาก Render ได้โดยตรง
    credentialSecret: false,
    uiPort: process.env.PORT || 1880,
    httpAdminRoot: '/',
    httpNodeRoot: '/',
    ui: { path: "ui" },
    functionGlobalContext: {}
};
