import { Modal } from "@/components/ui/modal"
import { QrCode, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

interface PaymentModalProps {
    isOpen: boolean
    onClose: () => void
    total: number
    onSuccess: () => void
}

export function PaymentModal({ isOpen, onClose, total, onSuccess }: PaymentModalProps) {
    const [step, setStep] = useState<'scan' | 'processing' | 'success'>('scan')


    useEffect(() => {
        if (isOpen) setStep('scan')
    }, [isOpen])

    const handleSimulatePayment = () => {
        setStep('processing')
        setTimeout(() => {
            setStep('success')
            setTimeout(() => {
                onSuccess()
                onClose()
            }, 1500)
        }, 2000)
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Pagamento via PIX">
            <div className="flex flex-col items-center justify-center py-6 space-y-6">
                {step === 'scan' && (
                    <>
                        <div className="relative group cursor-pointer" onClick={handleSimulatePayment}>
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative bg-white p-4 rounded-xl shadow-inner border border-border">
                                <QrCode className="w-48 h-48 text-black" />
                            </div>
                        </div>
                        <div className="text-center space-y-1">
                            <p className="text-sm text-muted-foreground">Valor total a pagar</p>
                            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
                            </p>
                        </div>
                        <p className="text-xs text-muted-foreground text-center">Escaneie o QR Code com seu app de banco. <br /> (Clique no QR para simular)</p>
                    </>
                )}

                {step === 'processing' && (
                    <div className="flex flex-col items-center py-10">
                        <Loader2 className="w-16 h-16 text-primary animate-spin mb-4" />
                        <p className="text-lg font-medium">Processando pagamento...</p>
                    </div>
                )}

                {step === 'success' && (
                    <div className="flex flex-col items-center py-10">
                        <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-4">
                            <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <p className="text-xl font-bold text-center">Pagamento Aprovado!</p>
                    </div>
                )}
            </div>
        </Modal>
    )
}
