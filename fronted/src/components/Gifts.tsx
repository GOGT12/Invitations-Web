import { useState } from 'react'
import { Gift, Copy, Check, ExternalLink, Mail, CreditCard } from 'lucide-react'


export interface GiftsTheme {
  containerClass: string
  wrapperClass: string
  xButtonClass: string

  iconContainerClass: string
  iconClass: string
  titleClass: string
  subtitleClass: string
  messageClass: string
  gridContainerClass: string
  bankCardClass: string
  bankHeaderClass: string
  bankIconClass: string
  bankTitleClass: string
  bankContentGridClass: string
  bankInfoListClass: string
  bankInfoLabelClass: string
  qrContainerClass: string
  qrImageClass: string
  qrCaptionClass: string
  buttonClass: string
  secondaryOptionsContainerClass: string
  envelopeBoxClass: string
  envelopeIconClass: string
  envelopeTitleClass: string
  envelopeTextClass: string
  externalRegistryBoxClass: string
  externalRegistryTitleClass: string
  externalRegistryTextClass: string
  externalRegistryIconClass: string


  imigeClass: string
  wrapperImageClass: string
}


export interface BankDetails {
  bankName: string
  accountType: string
  accountNumber: string
  holderName: string
  holderId: string // RUT / DNI / Cédula
  email: string
  qrCodeUrl?: string // Imagen opcional del QR
}


export interface GiftsData {
  sectionTitle?: string
  subtitle?: string
  message?: string
  bankDetails?: BankDetails
  externalRegistryUrl?: string // Link a Falabella/Ripley/Amazon
  externalRegistryName?: string
  showEnvelopeOption?: boolean // Mostrar opción Lluvia de Sobres
}

export interface GiftsProps {
  data: GiftsData
  theme: GiftsTheme
}

export default function Gifts({
  data,
  theme
}: GiftsProps) {
  const [copied, setCopied] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const handleIsOpen = () => {
    setIsOpen(!isOpen)
  }

  const handleCopyBankData = () => {
    if (!data.bankDetails) return
    const textToCopy = `
      *Datos para Transferencia*
      Banco: ${data.bankDetails.bankName}
      Tipo de Cuenta: ${data.bankDetails.accountType}
      N° de Cuenta: ${data.bankDetails.accountNumber}
      Titular: ${data.bankDetails.holderName}
      RUT/ID: ${data.bankDetails.holderId}
      Email: ${data.bankDetails.email}
    `.trim()

    navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.wrapperClass}`}>

        {/* Icono + Título */}
        <div className="flex justify-center mb-4">
          <div className={`${theme.iconContainerClass}`}>

          </div>
        </div>

        <p className={`${theme.titleClass}`}>{data.sectionTitle}</p>
        <p className={`${theme.subtitleClass}`}>{data.subtitle}</p>
        <p className={`${theme.messageClass}`}>
          {data.message}
        </p>

        {isOpen ? (

          <div className={`${theme.gridContainerClass} `}>

          {/* OPCIÓN 1: Transferencia Bancaria y QR */}
          {data.bankDetails && (
            <div className={`${theme.bankCardClass}`}>
              <div className={`${theme.xButtonClass}`} onClick={handleIsOpen}>
                X
              </div>
              <div className={`${theme.bankHeaderClass}`}>
                <p className={`${theme.bankTitleClass}`}>
                  Transferencia Bancaria
                </p>
              </div>

              <div className={`${theme.bankContentGridClass}`}>
                {/* Datos escriturales */}
                <div className={`${theme.bankInfoListClass}`}>
                  <p><strong className={`${theme.bankInfoLabelClass}`}>Banco:</strong> {data.bankDetails.bankName}</p>
                  <p><strong className={`${theme.bankInfoLabelClass}`}>Tipo:</strong> {data.bankDetails.accountType}</p>
                  <p><strong className={`${theme.bankInfoLabelClass}`}>N° Cuenta:</strong> {data.bankDetails.accountNumber}</p>
                  <p><strong className={`${theme.bankInfoLabelClass}`}>Titular:</strong> {data.bankDetails.holderName}</p>
                  <p><strong className={`${theme.bankInfoLabelClass}`}>RUT/ID:</strong> {data.bankDetails.holderId}</p>
                  <p><strong className={`${theme.bankInfoLabelClass}`}>Email:</strong> {data.bankDetails.email}</p>
                </div>

                {/* QR Code opcional */}
                {data.bankDetails.qrCodeUrl && (
                  <div className={`${theme.qrContainerClass}`}>
                    <img
                      src={data.bankDetails.qrCodeUrl}
                      alt="Código QR de Pago"
                      className={`${theme.qrImageClass}`}
                    />
                    <span className={`${theme.qrCaptionClass}`}>Escanea para pagar</span>
                  </div>
                )}
              </div>

              {/* Botón para copiar datos */}
              <button
                onClick={handleCopyBankData}
                className={`${theme.buttonClass}`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>¡Datos copiados al portapapeles!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar Datos Bancarios</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        ) : (

          <div
            className={`${theme.imigeClass}`}
            onClick={()=>handleIsOpen()}
          >
            <div className={`${theme.wrapperImageClass}`}>
              <span></span>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
