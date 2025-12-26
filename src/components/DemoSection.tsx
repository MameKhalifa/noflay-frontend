import React, { useState } from 'react';
import { Send, CheckCircle, MonitorPlay, Calendar, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const DemoSection = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Form state
    const [formData, setFormData] = useState({
        prenom: '',
        nom: '',
        email: '',
        telephone: '',
        poste: '',
        entreprise: '',
        pays: '',
        message: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/demo-request', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setSubmitted(true);
            } else {
                setError(data.error || 'Une erreur est survenue');
            }
        } catch (err) {
            setError('Impossible de se connecter au serveur. Veuillez réessayer.');
            console.error('Erreur:', err);
        } finally {
            setLoading(false);
        }
    };

    // Liste complète des pays en français
    const countries = [
        "Afghanistan", "Afrique du Sud", "Albanie", "Algérie", "Allemagne", "Andorre", "Angola", "Antigua-et-Barbuda",
        "Arabie saoudite", "Argentine", "Arménie", "Australie", "Autriche", "Azerbaïdjan", "Bahamas", "Bahreïn",
        "Bangladesh", "Barbade", "Belgique", "Belize", "Bénin", "Bhoutan", "Biélorussie", "Birmanie", "Bolivie",
        "Bosnie-Herzégovine", "Botswana", "Brésil", "Brunei", "Bulgarie", "Burkina Faso", "Burundi", "Cambodge",
        "Cameroun", "Canada", "Cap-Vert", "Centrafrique", "Chili", "Chine", "Chypre", "Colombie", "Comores",
        "Congo (Brazzaville)", "Congo (Kinshasa)", "Corée du Nord", "Corée du Sud", "Costa Rica", "Côte d'Ivoire",
        "Croatie", "Cuba", "Danemark", "Djibouti", "Dominique", "Égypte", "Émirats arabes unis", "Équateur", "Érythrée",
        "Espagne", "Estonie", "États-Unis", "Éthiopie", "Fidji", "Finlande", "France", "Gabon", "Gambie", "Géorgie",
        "Ghana", "Grèce", "Grenade", "Guatemala", "Guinée", "Guinée-Bissau", "Guinée équatoriale", "Guyana", "Haïti",
        "Honduras", "Hongrie", "Inde", "Indonésie", "Irak", "Iran", "Irlande", "Islande", "Israël", "Italie", "Jamaïque",
        "Japon", "Jordanie", "Kazakhstan", "Kenya", "Kirghizistan", "Kiribati", "Koweït", "Laos", "Lesotho", "Lettonie",
        "Liban", "Liberia", "Libye", "Liechtenstein", "Lituanie", "Luxembourg", "Macédoine du Nord", "Madagascar",
        "Malaisie", "Malawi", "Maldives", "Mali", "Malte", "Maroc", "Marshall", "Maurice", "Mauritanie", "Mexique",
        "Micronésie", "Moldavie", "Monaco", "Mongolie", "Monténégro", "Mozambique", "Namibie", "Nauru", "Népal",
        "Nicaragua", "Niger", "Nigeria", "Norvège", "Nouvelle-Zélande", "Oman", "Ouganda", "Ouzbékistan", "Pakistan",
        "Palaos", "Panama", "Papouasie-Nouvelle-Guinée", "Paraguay", "Pays-Bas", "Pérou", "Philippines", "Pologne",
        "Portugal", "Qatar", "Roumanie", "Royaume-Uni", "Russie", "Rwanda", "Saint-Christophe-et-Niévès", "Sainte-Lucie",
        "Saint-Marin", "Saint-Vincent-et-les-Grenadines", "Salomon", "Salvador", "Samoa", "São Tomé-et-Principe",
        "Sénégal", "Serbie", "Seychelles", "Sierra Leone", "Singapour", "Slovaquie", "Slovénie", "Somalie", "Soudan",
        "Soudan du Sud", "Sri Lanka", "Suède", "Suisse", "Suriname", "Syrie", "Tadjikistan", "Tanzanie", "Tchad",
        "Tchéquie", "Thaïlande", "Timor oriental", "Togo", "Tonga", "Trinité-et-Tobago", "Tunisie", "Turkménistan",
        "Turquie", "Tuvalu", "Ukraine", "Uruguay", "Vanuatu", "Vatican", "Venezuela", "Viêt Nam", "Yémen", "Zambie",
        "Zimbabwe"
    ];

    if (submitted) {
        return (
            <div className="min-h-screen bg-[#050A18] flex items-center justify-center px-6 font-sans">
                <div className="bg-[#0B1C3E] p-12 rounded-sm shadow-2xl text-center max-w-lg border-t-4 border-cyan-500">
                    <div className="w-20 h-20 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-cyan-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">Demande Reçue</h2>
                    <p className="text-slate-300 text-lg mb-8">
                        Merci. Un expert NoFLaY vous contactera sous peu pour confirmer votre créneau.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-8 py-3 bg-cyan-500 text-white font-bold hover:bg-cyan-600 transition-colors uppercase tracking-wide"
                    >
                        Retour au site
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#050A18] font-sans text-slate-300 selection:bg-cyan-500 selection:text-white">

            {/* Background elements */}
            <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-16 items-center relative z-10">

                {/* Left Column: Context */}
                <div className="lg:col-span-5 space-y-8">

                    <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                        Sécurisez votre <br />
                        <span className="text-cyan-500">Infrastructure</span>
                    </h1>

                    <p className="text-lg text-slate-400 leading-relaxed">
                        Découvrez comment NoFLaY Networks protège vos actifs critiques. Remplissez le formulaire pour planifier une démonstration technique personnalisée avec nos ingénieurs.
                    </p>

                    <div className="space-y-6 pt-4">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-[#0B1C3E] rounded text-white mt-1">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-white">Analyse de la surface d'attaque</h4>
                                <p className="text-sm text-slate-500">Identification des vulnérabilités exposées.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-[#0B1C3E] rounded text-white mt-1">
                                <Globe className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-white">Protection xDNS</h4>
                                <p className="text-sm text-slate-500">Filtrage et sécurisation du trafic DNS en temps réel.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: The Form */}
                <div className="lg:col-span-7">
                    <div className="bg-white p-8 md:p-10 shadow-xl relative overflow-hidden rounded-lg">
                        {/* Cyan top line accent */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-300"></div>

                        <div className="text-center mb-10">
                            <h3 className="text-2xl font-bold text-slate-900">Contactez nos experts</h3>
                            <p className="text-slate-500 text-sm mt-2">NoFLaY Networks • Équipe Ingénierie</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name Row */}
                            <div className="grid md:grid-cols-2 gap-5">
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-1">
                                        Prénom <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="prenom"
                                        value={formData.prenom}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded"
                                        placeholder="Ex: Moussa"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-1">
                                        Nom <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="nom"
                                        value={formData.nom}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded"
                                        placeholder="Ex: Diop"
                                    />
                                </div>
                            </div>

                            {/* Contact Row */}
                            <div className="grid md:grid-cols-2 gap-5">
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-1">
                                        Email Professionnel <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded"
                                        placeholder="nom@entreprise.com"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-1">
                                        Numéro de Téléphone <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        name="telephone"
                                        value={formData.telephone}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded"
                                        placeholder="+221 77..."
                                    />
                                </div>
                            </div>

                            {/* Company Row */}
                            <div className="grid md:grid-cols-2 gap-5">
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-1">
                                        Poste / Fonction <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="poste"
                                        value={formData.poste}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded"
                                        placeholder="Ex: CTO"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-1">
                                        Nom de l'Entreprise <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="entreprise"
                                        value={formData.entreprise}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded"
                                        placeholder="Votre Société"
                                    />
                                </div>
                            </div>

                            {/* Country Select */}
                            <div className="space-y-1">
                                <label className="block text-sm font-bold text-slate-700 mb-1">
                                    Pays <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        name="pays"
                                        value={formData.pays}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 focus:outline-none appearance-none cursor-pointer transition-colors rounded"
                                    >
                                        <option value="" disabled>Sélectionner un Pays</option>
                                        {countries.map((country) => (
                                            <option key={country} value={country}>{country}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Message Field */}
                            <div className="space-y-1">
                                <label className="block text-sm font-bold text-slate-700 mb-1">
                                    Message (Optionnel)
                                </label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 focus:border-cyan-500 text-slate-900 placeholder-slate-400 focus:outline-none transition-colors rounded resize-none"
                                    placeholder="Dites-nous en plus sur vos besoins..."
                                />
                            </div>

                            {/* Permission Checkbox */}
                            <div className="pt-2 flex items-start gap-3">
                                <div className="relative flex items-center pt-1">
                                    <input
                                        type="checkbox"
                                        id="permission"
                                        required
                                        className="peer h-5 w-5 cursor-pointer appearance-none bg-slate-50 border border-slate-300 checked:bg-cyan-500 checked:border-cyan-500 transition-all rounded-sm"
                                    />
                                    <svg className="absolute w-3.5 h-3.5 text-white left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 14 14" fill="none">
                                        <path d="M3 8L6 11L11 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <label htmlFor="permission" className="text-sm text-slate-600 cursor-pointer select-none">
                                    J'autorise NoFLaY Networks à me contacter concernant cette demande. <span className="text-red-500">*</span>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-gradient-to-r from-black to-cyan-500 hover:opacity-90 text-white font-bold text-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <span className="animate-pulse">Traitement...</span>
                                    ) : (
                                        <>
                                            Contactez-nous <ArrowRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DemoSection;