import { useMemo, useState } from "react";
import { onlyDigits, validate } from "./Digits";
import useMockCard from "../../hooks/useMockCard";
import "./AddMockCard.css";

function AddMockCard({ initialData }) {
    const [fullName, setFullName] = useState(initialData?.fullName || "");
    const [cardNumber, setCardNumber] = useState(initialData?.cardNumber || "");
    const [cvc, setCvc] = useState(initialData?.cvc || "");
    const [expiryMonth, setExpiryMonth] = useState(initialData?.expiryMonth || 12);
    const [expiryYear, setExpiryYear] = useState(initialData?.expiryYear || 2030);

    const { createCard } = useMockCard();

    /* =========================
       UI STATE
       ========================= */
    const [isBack, setIsBack] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [created, setCreated] = useState(null);



    /* =========================
       DERIVED / FORMATTED VALUES
       ========================= */

    const formattedCardNumber = useMemo(() => {
        const digits = onlyDigits(cardNumber).slice(0, 16);
        const groups = digits.match(/.{1,4}/g) || [];
        return groups.join(" ") || "**** **** **** ****";
    }, [cardNumber]);

    const last4 = useMemo(() => {
        return onlyDigits(cardNumber).slice(-4) || "****";
    }, [cardNumber]);

    const maskedCvc = useMemo(() => {
        const digits = onlyDigits(cvc).slice(0, 4);
        return digits ? digits.replace(/./g, "*") : "***";
    }, [cvc]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setCreated(null);

        const payload = {
            fullName: fullName.trim(),
            cardNumber: onlyDigits(cardNumber).slice(0, 16),
            cvc,
            expiryMonth: Number(expiryMonth),
            expiryYear: Number(expiryYear),
        };

        const msg = validate(payload);
        if (msg) {
            setError(msg);
            return;
        }

        try {
            setLoading(true);
            const res = await createCard(payload);
            if (!res?.ok) {
                setError(res?.message || "Something went wrong");
                return;
            }
            setCreated(res.card);
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="addCardContainer">
            <h2>Add Bank Card</h2>

            <div className="cardWrap">
                <div className={`card3d ${isBack ? "flip" : ""}`}>
                    {/* Front */}
                    <div className="cardFace cardFront">
                        <div className="chipRow">
                            <div className="chip" />
                            <div className="brand">VISA</div>
                        </div>

                        <div className="cardNumber">{formattedCardNumber}</div>

                        <div className="bottomRow">
                            <div className="nameBlock">
                                <div className="label">Card Holder</div>
                                <div className="value">{fullName || "FULL NAME"}</div>
                            </div>

                            <div className="expBlock">
                                <div className="label">Expiry</div>
                                <div className="value">
                                    {String(expiryMonth).padStart(2, "0")}/
                                    {String(expiryYear).slice(-2)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Back */}
                    <div className="cardFace cardBack">
                        <div className="magStripe" />
                        <div className="cvcRow">
                            <div className="cvcLabel">CVC</div>
                            <div className="cvcBox">{maskedCvc}</div>
                        </div>
                        <div className="backInfo">Last4: {last4}</div>
                    </div>
                </div>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div className="field">
                    <label>Full name</label>
                    <input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>

                <div className="field">
                    <label>Card number</label>
                    <input
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        inputMode="numeric"
                    />
                </div>

                <div className="row3">
                    <div className="field">
                        <label>CVC</label>
                        <input
                            value={cvc}
                            onChange={(e) => setCvc(e.target.value)}
                            onFocus={() => setIsBack(true)}
                            onBlur={() => setIsBack(false)}
                            placeholder="123"
                            inputMode="numeric"
                        />
                    </div>

                    <div className="field">
                        <label>Expiry month</label>
                        <input
                            type="number"
                            min="1"
                            max="12"
                            value={expiryMonth}
                            onChange={(e) => setExpiryMonth(e.target.value)}
                        />
                    </div>

                    <div className="field">
                        <label>Expiry year</label>
                        <input
                            type="number"
                            min="2024"
                            max="2100"
                            value={expiryYear}
                            onChange={(e) => setExpiryYear(e.target.value)}
                        />
                    </div>
                </div>

                {error && <div className="error">{error}</div>}

                <button className="submitBtn" type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit"}
                </button>

                {created && (
                    <div className="success">
                        <b>Done</b>
                        <div>Card ID: {created.cardId}</div>
                        <div>Masked: {created.cardNumberMasked}</div>
                        <div>
                            Expiry: {created.expiryMonth}/{created.expiryYear}
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}

export default AddMockCard;
