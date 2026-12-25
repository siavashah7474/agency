declare module "nodemailer" {
  const nodemailer: any;
  export default nodemailer;
}

declare module "nodemailer/lib/mail-composer/index.js" {
  const MailComposer: any;
  export default MailComposer;
}
