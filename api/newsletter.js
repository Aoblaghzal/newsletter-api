import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_D1fTtNvC_AdMCe8rqCNxvY2r7LVjzzHUV');

export default async function handler(req, res) {
  // Configuration CORS pour permettre les requêtes depuis Blogger
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Gérer les requêtes OPTIONS (preflight)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Vérifier que c'est une requête POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, source = 'blogger-site' } = req.body;

    // Validation de l'email
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Envoyer l'email de confirmation via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
      to: [email],
      subject: '🎉 Bienvenue à la newsletter ReviewProspector !',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Bienvenue à la newsletter ReviewProspector</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Bienvenue !</h1>
            <p style="color: white; margin: 10px 0 0 0; font-size: 16px;">Vous êtes maintenant inscrit à notre newsletter</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #2d3748; margin-top: 0;">Merci de votre inscription !</h2>
            <p>Bonjour,</p>
            <p>Nous sommes ravis de vous accueillir dans notre communauté de passionnés de marketing digital et d'affiliation !</p>
            <p>Vous recevrez désormais nos meilleurs conseils, analyses de produits, et stratégies pour réussir en ligne.</p>
          </div>
          
          <div style="background: #e6fffa; padding: 20px; border-radius: 8px; border-left: 4px solid #38b2ac; margin-bottom: 25px;">
            <h3 style="color: #2c7a7b; margin-top: 0;">📧 Que recevrez-vous ?</h3>
            <ul style="color: #2d3748;">
              <li>Analyses détaillées de produits d'affiliation</li>
              <li>Stratégies de marketing digital éprouvées</li>
              <li>Conseils pour optimiser vos revenus en ligne</li>
              <li>Exclusivités et offres spéciales</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://reviewprospector.com" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
              Visiter notre site
            </a>
          </div>
          
          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; text-align: center; color: #718096; font-size: 14px;">
            <p>Cet email a été envoyé à ${email}</p>
            <p>Source: ${source}</p>
            <p>Si vous ne souhaitez plus recevoir nos emails, vous pouvez vous désinscrire à tout moment.</p>
          </div>
        </body>
        </html>
      `
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ 
        error: 'Failed to send email',
        details: error.message 
      });
    }

    console.log('Email sent successfully:', data);
    
    return res.status(200).json({
      success: true,
      message: 'Confirmation email sent successfully',
      email: email,
      id: data.id
    });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
}
