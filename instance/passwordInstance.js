import crypto from 'crypto'
const passwordInstance = {}
passwordInstance.resetPasswordToken = function () {
  const resetToken = crypto.randomBytes(32).toString('hex')
  this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex')
  this.resetTokenExpiry = Date.now() + 10 * 60 * 1000
  console.log(this)
  return resetToken;
}


export default passwordInstance