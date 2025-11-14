const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const mailer = require('../js/email');

router.get('/', (req, res) => {
  res.render('pages/email', { old: {}, errors: {} });
});

router.post('/send',
  
  [
    body('name').trim().notEmpty().withMessage('Nome é obrigatório'),
    body('email').trim().isEmail().withMessage('E-mail inválido'),
    body('phone').optional({ checkFalsy: true }).isLength({ min: 8 }).withMessage('Telefone inválido'),
    body('subject').trim().notEmpty().withMessage('Assunto é obrigatório'),
    body('message').trim().notEmpty().withMessage('Mensagem é obrigatória')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    const mapped = errors.mapped();

    if (!errors.isEmpty()) {
      return res.status(422).render('pages/email', { old: req.body, errors: mapped });
    }

    try {
      await mailer.sendContactEmail(req.body);
      return res.render('pages/mensagem');
    } catch (err) {
      console.error('Erro ao enviar e-mail:', err);
      return res.status(500).render('pages/email', { old: req.body, errors: { send: { msg: 'Erro ao enviar e-mail. Tente novamente.' } } });
    }
  }
);

module.exports = router;
